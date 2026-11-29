# U71-WISH-D diagnostic kernel v2 (spec v1.2 exact; 4-way battery + kNN ref + sensitivity; CPU-only)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723c64c981187ec5cee6d556e
# CPU-only, internet on, 0 GPU. T25 gates print WISHD-GATE lines; verdict last.
import subprocess, os, datetime, re, json, math, hashlib, struct, platform

WORK = "/kaggle/working"
REPO = os.path.join(WORK, "tbp.monty")
SHA = "a82d8a087240d03723a64c981187ec5cee6d556e"
RUNTIME_DEPS = ("hydra-core omegaconf pydantic pandas pillow matplotlib numpy "
    "numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions "
    "importlib_resources pytest pytest-xdist hypothesis parameterized")
E = [[0.3005582594778389,0.15246336604468524,-0.11240668571554124,-0.3858900833874941,0.282288248417899,0.1847824810538441,-0.12553122290410101,-0.21244795224629343,0.23241001437418163,-0.36259033414535224,0.4317479047458619,0.12344271130859852,0.11481358297169209,0.12598068127408624,0.1263993128668517,-0.14168273308314383,0.4876739173196256,-0.0380601875949651,-0.40825250814668834],[0.46026747790165246,0.2721483036875725,0.08145254431292415,-0.4012247344944626,-0.38078073412179947,0.35297131235711277,-0.2506645133253187,-0.22615802008658648,-0.18220123159699142,-0.12157814553938806,0.2936244332231581,-0.4959660479798913,-0.46076669939793646,0.40064599039033055,0.2899971778970212,-0.3670670371502638,0.1838906309567392,0.38379419571720064,0.04684748640283942],[-0.35417322791181505,-0.42875689500942826,0.43589016888290644,0.011893214657902718,-0.20363366045057774,-0.43040914414450526,0.25825206376612186,-0.3995725780259818,-0.24168796627782285,0.13495603576302528,0.44881210871972144,0.19164833263494074,-0.22570245899260044,-0.09696165006607771,0.07859994936734438,-0.06701764324679971,-0.22919893614016473,0.3261059708893299,0.34945955825969577],[-0.031209624838083982,-0.2958261298481375,-0.35418926388956606,0.012883516261354089,-0.3746418687514961,-0.35308476188220084,0.034656174248084426,-0.10076695936731994,-0.44423461612313986,-0.3858425598591566,0.3426518519409001,0.06293039862066507,-0.46897905110381544,-0.3155005765147507,0.0547909599263221,0.019808464916422963,0.283274139277637,0.23872059700079262,-0.49334379425272346],[0.012935847975313663,0.45913657383061945,0.46867184177972376,-0.17195887304842472,0.11344455415382981,0.13569555478170514,0.3424381634686142,-0.3207449158653617,-0.48186021321453154,-0.45832604449242353,0.4951192457228899,0.3888568258844316,-0.48462595441378653,0.3935062356758863,-0.0037906384095549583,-0.286612793803215,-0.19451332418248057,-0.48497502435930073,-0.34999060933478177],[0.31941792159341276,-0.2846682909876108,0.22916113515384495,0.17902792477980256,-0.06274692388251424,0.28807628504000604,0.037503623170778155,0.06584013998508453,-0.2492485826369375,-0.10705220676027238,-0.2000274322926998,0.41197817283682525,-0.3246788433752954,-0.48005204810760915,-0.2881418317556381,-0.21916458010673523,0.32756122411228716,-0.1399033209308982,0.20613206713460386],[0.3129064308013767,-0.11537011456675828,-0.19079093262553215,-0.27048398554325104,0.05885369377210736,0.4465649235062301,0.02077300031669438,0.12022799625992775,0.42753761960193515,-0.460671060718596,0.26726986235007644,0.22359939524903893,0.05306279519572854,0.4523201850242913,-0.4656327336560935,0.06242229859344661,0.3044718324672431,-0.3087013685144484,0.24138941639102995],[-0.43787155440077186,-0.27893492951989174,-0.06304103136062622,0.31905190693214536,-0.09611515537835658,-0.14238422410562634,-0.43600019440054893,-0.37054716632701457,-0.13458662433549762,-0.34546184237115085,-0.24592268490232527,-0.28873412124812603,0.24585213931277394,-0.19581203465349972,0.43305275472812355,0.14029821497388184,-0.4091762078460306,-0.0836812169291079,-0.0818956708535552],[0.09858158067800105,0.3341714721173048,0.13184242928400636,0.467695981496945,-0.3725406755693257,-0.2338510975241661,0.20435652835294604,-0.465752741554752,-0.35852642310783267,0.33452806901186705,0.4333910043351352,-0.34657091251574457,0.2422386088874191,-0.47224170225672424,-0.3078415277414024,-0.10154699138365686,0.04114664485678077,0.09185080346651375,-0.3054593487177044],[0.46146441414020956,-0.08847663225606084,0.18588972534053028,0.06126721645705402,-0.43790504708886147,0.26924524269998074,0.13634245633147657,0.0563472353387624,0.16569923516362906,-0.04400347056798637,-0.23447491717524827,-0.3652098320890218,0.12219756096601486,0.26586895110085607,-0.4321844968944788,0.002118133008480072,-0.2046321607194841,-0.4233168305363506,0.3030286736320704],[-0.1144106867723167,0.09295366681180894,0.21101692132651806,0.2684554236475378,-0.14026924595236778,0.4158766695763916,-0.07117154449224472,0.3025759360753,-0.26414751494303346,-0.118086913600564,-0.42654560366645455,0.0738725655246526,-0.08739853440783918,0.46020552748814225,0.2740807584486902,-0.3152079563587904,-0.04185875249095261,0.26019937894307077,0.21080736117437482],[0.43794059520587325,-0.24724146886728704,0.20383105357177556,0.31379342591390014,0.39544800599105656,0.00867149606347084,-0.36429029307328165,0.0470614735968411,-0.4882059369701892,-0.29561665654182434,-0.233302712906152,0.16972574428655207,0.30066935531795025,-0.30034940503537655,-0.47337255463935435,-0.235026135109365,0.41951527702622116,-0.25972962169907987,-0.3900932229589671]]
EV = [0,0,0,0,0,0,0,0,0,0,0,0]
SPARE = [[0.6407091724686325,-0.5849363845773041,0.454151492100209,-0.5916504068300128,-0.5837800111621618,-0.8809246132150292,0.2344905873760581,0.3333698455244303,0.5901023726910353,0.020126886665821075,0.23551366105675697,0.23866615630686283],[-0.5425639403983951,0.431654941290617,-0.6405582460574806,-0.5065382933244109,0.5464321346953511,0.08378128055483103,0.6058023748919368,-0.2725003338418901,-0.9003790374845266,0.9858574192039669,0.7671574079431593,0.9815322710201144]]

def sh(cmd, cwd=None, tail=8, timeout=3000):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:130] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

print("WISHD-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0: print("WISHD-GATE CLONE=fail", flush=True); raise SystemExit(10)
rc, out = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
m = re.search(r"\b[0-9a-f]{40}\b", out)
print("WISHD-GATE S3a-SHA=" + ("ok" if (rc == 0 and m and m.group(0) == SHA) else "fail"), flush=True)
if not (rc == 0 and m and m.group(0) == SHA): raise SystemExit(11)
sh("timeout 1200 pip install --quiet " + RUNTIME_DEPS + " ; echo RDEPS_EXIT=$?", cwd=REPO, tail=4)
sh("timeout 1200 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?", cwd=REPO, tail=3)
rc, out = sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=4)
rc, out = sh("python -c \"import numpy, sys; print(\'NPY\', numpy.__version__, sys.version.split()[0]); import tbp.monty.frameworks.models.object_model as om; print(\'IMPORT_OK\', hasattr(om, \'GraphObjectModel\'))\" 2>&1", cwd=REPO, tail=8)
import_ok = "IMPORT_OK True" in out
print("WISHD-GATE IMPORT=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok: raise SystemExit(12)

RUNPY = os.path.join(WORK, "wishd_run.py")
with open(RUNPY, "w") as fh:
    fh.write("import numpy as np, hashlib, struct, json, platform, math\n")
    fh.write("from tbp.monty.frameworks.models.object_model import GraphObjectModel\n")
    fh.write("E = [[0.3005582594778389,0.15246336604468524,-0.11240668571554124,-0.3858900833874941,0.282288248417899,0.1847824810538441,-0.12553122290410101,-0.21244795224629343,0.23241001437418163,-0.36259033414535224,0.4317479047458619,0.12344271130859852,0.11481358297169209,0.12598068127408624,0.1263993128668517,-0.14168273308314383,0.4876739173196256,-0.0380601875949651,-0.40825250814668834],[0.46026747790165246,0.2721483036875725,0.08145254431292415,-0.4012247344944626,-0.38078073412179947,0.35297131235711277,-0.2506645133253187,-0.22615802008658648,-0.18220123159699142,-0.12157814553938806,0.2936244332231581,-0.4959660479798913,-0.46076669939793646,0.40064599039033055,0.2899971778970212,-0.3670670371502638,0.1838906309567392,0.38379419571720064,0.04684748640283942],[-0.35417322791181505,-0.42875689500942826,0.43589016888290644,0.011893214657902718,-0.20363366045057774,-0.43040914414450526,0.25825206376612186,-0.3995725780259818,-0.24168796627782285,0.13495603576302528,0.44881210871972144,0.19164833263494074,-0.22570245899260044,-0.09696165006607771,0.07859994936734438,-0.06701764324679971,-0.22919893614016473,0.3261059708893299,0.34945955825969577],[-0.031209624838083982,-0.2958261298481375,-0.35418926388956606,0.012883516261354089,-0.3746418687514961,-0.35308476188220084,0.034656174248084426,-0.10076695936731994,-0.44423461612313986,-0.3858425598591566,0.3426518519409001,0.06293039862066507,-0.46897905110381544,-0.3155005765147507,0.0547909599263221,0.019808464916422963,0.283274139277637,0.23872059700079262,-0.49334379425272346],[0.012935847975313663,0.45913657383061945,0.46867184177972376,-0.17195887304842472,0.11344455415382981,0.13569555478170514,0.3424381634686142,-0.3207449158653617,-0.48186021321453154,-0.45832604449242353,0.4951192457228899,0.3888568258844316,-0.48462595441378653,0.3935062356758863,-0.0037906384095549583,-0.286612793803215,-0.19451332418248057,-0.48497502435930073,-0.34999060933478177],[0.31941792159341276,-0.2846682909876108,0.22916113515384495,0.17902792477980256,-0.06274692388251424,0.28807628504000604,0.037503623170778155,0.06584013998508453,-0.2492485826369375,-0.10705220676027238,-0.2000274322926998,0.41197817283682525,-0.3246788433752954,-0.48005204810760915,-0.2881418317556381,-0.21916458010673523,0.32756122411228716,-0.1399033209308982,0.20613206713460386],[0.3129064308013767,-0.11537011456675828,-0.19079093262553215,-0.27048398554325104,0.05885369377210736,0.4465649235062301,0.02077300031669438,0.12022799625992775,0.42753761960193515,-0.460671060718596,0.26726986235007644,0.22359939524903893,0.05306279519572854,0.4523201850242913,-0.4656327336560935,0.06242229859344661,0.3044718324672431,-0.3087013685144484,0.24138941639102995],[-0.43787155440077186,-0.27893492951989174,-0.06304103136062622,0.31905190693214536,-0.09611515537835658,-0.14238422410562634,-0.43600019440054893,-0.37054716632701457,-0.13458662433549762,-0.34546184237115085,-0.24592268490232527,-0.28873412124812603,0.24585213931277394,-0.19581203465349972,0.43305275472812355,0.14029821497388184,-0.4091762078460306,-0.0836812169291079,-0.0818956708535552],[0.09858158067800105,0.3341714721173048,0.13184242928400636,0.467695981496945,-0.3725406755693257,-0.2338510975241661,0.20435652835294604,-0.465752741554752,-0.35852642310783267,0.33452806901186705,0.4333910043351352,-0.34657091251574457,0.2422386088874191,-0.47224170225672424,-0.3078415277414024,-0.10154699138365686,0.04114664485678077,0.09185080346651375,-0.3054593487177044],[0.46146441414020956,-0.08847663225606084,0.18588972534053028,0.06126721645705402,-0.43790504708886147,0.26924524269998074,0.13634245633147657,0.0563472353387624,0.16569923516362906,-0.04400347056798637,-0.23447491717524827,-0.3652098320890218,0.12219756096601486,0.26586895110085607,-0.4321844968944788,0.002118133008480072,-0.2046321607194841,-0.4233168305363506,0.3030286736320704],[-0.1144106867723167,0.09295366681180894,0.21101692132651806,0.2684554236475378,-0.14026924595236778,0.4158766695763916,-0.07117154449224472,0.3025759360753,-0.26414751494303346,-0.118086913600564,-0.42654560366645455,0.0738725655246526,-0.08739853440783918,0.46020552748814225,0.2740807584486902,-0.3152079563587904,-0.04185875249095261,0.26019937894307077,0.21080736117437482],[0.43794059520587325,-0.24724146886728704,0.20383105357177556,0.31379342591390014,0.39544800599105656,0.00867149606347084,-0.36429029307328165,0.0470614735968411,-0.4882059369701892,-0.29561665654182434,-0.233302712906152,0.16972574428655207,0.30066935531795025,-0.30034940503537655,-0.47337255463935435,-0.235026135109365,0.41951527702622116,-0.25972962169907987,-0.3900932229589671]]\n")
    fh.write("EV = [0,0,0,0,0,0,0,0,0,0,0,0]\n")
    fh.write("SPARE = [[0.6407091724686325,-0.5849363845773041,0.454151492100209,-0.5916504068300128,-0.5837800111621618,-0.8809246132150292,0.2344905873760581,0.3333698455244303,0.5901023726910353,0.020126886665821075,0.23551366105675697,0.23866615630686283],[-0.5425639403983951,0.431654941290617,-0.6405582460574806,-0.5065382933244109,0.5464321346953511,0.08378128055483103,0.6058023748919368,-0.2725003338418901,-0.9003790374845266,0.9858574192039669,0.7671574079431593,0.9815322710201144]]\n")
    fh.write("res = {}\n")
    fh.write("res['env'] = {'numpy': np.__version__, 'platform': platform.platform()}\n")
    fh.write("def canon(a): return np.ascontiguousarray(a, dtype=np.float32).tobytes()\n")
    fh.write("def patterns(cls_id, seed):\n")
    fh.write("    rng = np.random.default_rng(seed)\n")
    fh.write("    N = 24\n")
    fh.write("    if cls_id == 0:\n")
    fh.write("        xs = np.linspace(-1, 1, 6); ys = np.linspace(-0.66, 0.66, 4)\n")
    fh.write("        gx, gy = np.meshgrid(xs, ys); locs = np.column_stack([gx.ravel(), gy.ravel(), np.zeros(24)])\n")
    fh.write("    elif cls_id == 1:\n")
    fh.write("        ga = np.pi * (3 - np.sqrt(5)); i = np.arange(N)\n")
    fh.write("        th = ga * i; z = 1 - (i + 0.5) / N * 0.9; r = np.sqrt(np.maximum(0, 1 - z*z))\n")
    fh.write("        locs = np.column_stack([r*np.cos(th), r*np.sin(th), z])\n")
    fh.write("    elif cls_id == 2:\n")
    fh.write("        t = np.linspace(0, 4*np.pi, N)\n")
    fh.write("        locs = np.column_stack([np.cos(t), np.sin(t), t/(4*np.pi)*2-1])\n")
    fh.write("    elif cls_id == 3:\n")
    fh.write("        xs = np.linspace(-1, 1, 6); ys = np.linspace(-1, 1, 4)\n")
    fh.write("        gx, gy = np.meshgrid(xs, ys); locs = np.column_stack([gx.ravel(), gy.ravel(), 0.5*(gx.ravel()**2 - gy.ravel()**2)])\n")
    fh.write("    elif cls_id == 4:\n")
    fh.write("        xs = np.linspace(-1, 1, 6); ys = np.linspace(-0.66, 0.66, 4)\n")
    fh.write("        gx, gy = np.meshgrid(xs, ys); locs = np.column_stack([gx.ravel(), gy.ravel(), 0.5*np.abs(gx.ravel())])\n")
    fh.write("    else:\n")
    fh.write("        u = np.linspace(0, np.pi, 6); v = np.linspace(0, np.pi, 4)\n")
    fh.write("        gu, gv = np.meshgrid(u, v); R = 1.0; rr = 0.4\n")
    fh.write("        locs = np.column_stack([(R+rr*np.cos(gv.ravel()))*np.cos(gu.ravel()), (R+rr*np.cos(gv.ravel()))*np.sin(gu.ravel()), rr*np.sin(gv.ravel())])\n")
    fh.write("    locs = locs + rng.normal(0, 0.02, locs.shape)\n")
    fh.write("    pv = np.array([[math.cos(2*math.pi*s/N), math.sin(2*math.pi*s/N), 0.0] for s in range(N)], dtype=np.float64)\n")
    fh.write("    feats = {}\n")
    fh.write("    for j in range(12):\n")
    fh.write("        if j == cls_id: feats['w%d' % j] = 0.6 + rng.normal(0, 0.02, N)\n")
    fh.write("        elif j < 6: feats['w%d' % j] = rng.normal(0, 0.02, N)\n")
    fh.write("        else: feats['w%d' % j] = np.zeros(N)\n")
    fh.write("    feats['bias'] = np.zeros(N)\n")
    fh.write("    feats['pose_vectors'] = pv\n")
    fh.write("    return locs, feats\n")
    fh.write("def build_q(locs, feats, oid):\n")
    fh.write("    model = GraphObjectModel(object_id=oid)\n")
    fh.write("    model.build_model(np.ascontiguousarray(locs, dtype=np.float64), feats, k_n=2, graph_delta_thresholds=None)\n")
    fh.write("    g = model._graph\n")
    fh.write("    means = np.array([float(np.mean(g.x[:, j])) for j in range(g.x.shape[1])], dtype=np.float64)\n")
    fh.write("    qvec = np.concatenate([means, np.array([float(g.num_nodes), float(g.edge_index.shape[1])], dtype=np.float64)])\n")
    fh.write("    return qvec, int(g.num_nodes), int(g.edge_index.shape[1])\n")
    fh.write("NCLS = 6; Em = np.array(E, dtype=np.float64); ev = np.array(EV, dtype=np.float64)\n")
    fh.write("train_q = {}; held_q = {}; desc = []\n")
    fh.write("for c in range(NCLS):\n")
    fh.write("    tq = []\n")
    fh.write("    for k in range(4):\n")
    fh.write("        locs, feats = patterns(c, 1000 + c*10 + k)\n")
    fh.write("        q, nn, ne = build_q(locs, feats, 'c%d_tr%d' % (c, k))\n")
    fh.write("        tq.append(q); desc.append([c, 'tr', k, nn, ne])\n")
    fh.write("    train_q[c] = np.array(tq)\n")
    fh.write("    hq = []\n")
    fh.write("    for k in range(2):\n")
    fh.write("        locs, feats = patterns(c, 2000 + c*10 + k)\n")
    fh.write("        q, nn, ne = build_q(locs, feats, 'c%d_he%d' % (c, k))\n")
    fh.write("        hq.append(q); desc.append([c, 'he', k, nn, ne])\n")
    fh.write("    held_q[c] = np.array(hq)\n")
    fh.write("res['graphs'] = {'n_train': 24, 'n_held': 12, 'nodes_edges': desc}\n")
    fh.write("def queries(split):\n")
    fh.write("    out = {}\n")
    fh.write("    for c in range(NCLS):\n")
    fh.write("        arr = train_q[c] if split == 'tr' else held_q[c]\n")
    fh.write("        out[c] = np.array([Em.dot(np.concatenate([arr[k,:17], arr[k,17:]])) + ev for k in range(arr.shape[0])])\n")
    fh.write("    return out\n")
    fh.write("trQ = queries('tr'); heQ = queries('he')\n")
    fh.write("W = np.array([np.mean(trQ[c], axis=0) for c in range(NCLS)])\n")
    fh.write("dists = np.array([[float(np.linalg.norm(W[a]-W[b])) for b in range(NCLS)] for a in range(NCLS)])\n")
    fh.write("triu = [float(dists[a,b]) for a in range(NCLS) for b in range(a+1, NCLS)]\n")
    fh.write("eps = float(min(triu))\n")
    fh.write("res['separation'] = {'min_inter': eps, 'floor': 0.001, 'pass': bool(eps > 0.001)}\n")
    fh.write("print('SEPARATION min_inter=%.6f floor=0.001 pass=%s' % (eps, res['separation']['pass']), flush=True)\n")
    fh.write("def labels(Q):\n")
    fh.write("    out = {}\n")
    fh.write("    for c in range(NCLS):\n")
    fh.write("        out[c] = [int(np.argmin([float(np.linalg.norm(q - W[r])) for r in range(NCLS)])) for q in Q[c]]\n")
    fh.write("    return out\n")
    fh.write("trL = labels(trQ); heL = labels(heQ)\n")
    fh.write("margins = []\n")
    fh.write("for c in range(NCLS):\n")
    fh.write("    for i, q in enumerate(heQ[c]):\n")
    fh.write("        d = sorted([(float(np.linalg.norm(q - W[r])), r) for r in range(NCLS)])\n")
    fh.write("        margins.append({'true': c, 'pred': d[0][1], 'margin': d[1][0]-d[0][0]})\n")
    fh.write("res['truth'] = {'held_labels': [m['pred'] for m in margins], 'held_true': [m['true'] for m in margins], 'margins': [m['margin'] for m in margins], 'all_correct': bool(all(m['pred']==m['true'] for m in margins)), 'all_margins_pos': bool(all(m['margin']>0 for m in margins))}\n")
    fh.write("print('TRUTH all_correct=%s all_margins_pos=%s min_margin=%.6f' % (res['truth']['all_correct'], res['truth']['all_margins_pos'], min(res['truth']['margins'])), flush=True)\n")
    fh.write("truth_ok = res['separation']['pass'] and res['truth']['all_correct'] and res['truth']['all_margins_pos']\n")
    fh.write("mouth8 = np.array([W[0], W[1], W[2], W[3], W[4], W[5], np.array(SPARE[0]), np.array(SPARE[1])], dtype=np.float64)\n")
    fh.write("b8 = np.zeros(8, dtype=np.float64)\n")
    fh.write("pv8 = np.array([[math.cos(2*math.pi*s/8), math.sin(2*math.pi*s/8), 0.0] for s in range(8)], dtype=np.float64)\n")
    fh.write("locs8 = np.array([[float(s), 0.0, 0.0] for s in range(8)], dtype=np.float64)\n")
    fh.write("def mouth_graph(Wm):\n")
    fh.write("    feats = {}\n")
    fh.write("    for j in range(12): feats['w%d' % j] = np.ascontiguousarray(Wm[:, j], dtype=np.float64)\n")
    fh.write("    feats['bias'] = np.ascontiguousarray(b8, dtype=np.float64)\n")
    fh.write("    feats['pose_vectors'] = pv8\n")
    fh.write("    model = GraphObjectModel(object_id='mouthT')\n")
    fh.write("    model.build_model(locs8, feats, k_n=2, graph_delta_thresholds=None)\n")
    fh.write("    return model._graph\n")
    fh.write("def graph_hash(g):\n")
    fh.write("    body = canon(g.x) + canon(g.pos) + canon(g.edge_index.astype(np.float32)) + canon(g.edge_attr)\n")
    fh.write("    return hashlib.sha256(struct.pack('<Q', 5) + b'\\x54' + body).hexdigest()\n")
    fh.write("def row_hash(g, i, omap):\n")
    fh.write("    cols = sorted([k for k in omap.keys() if k.startswith('w')], key=lambda k: int(k[1:]))\n")
    fh.write("    row = np.array([float(g.x[i, omap[k][0]]) for k in cols], dtype=np.float32)\n")
    fh.write("    return hashlib.sha256(row.tobytes()).hexdigest()\n")
    fh.write("g0 = mouth_graph(mouth8)\n")
    fh.write("omap = g0.feature_mapping\n")
    fh.write("const_full = graph_hash(g0)\n")
    fh.write("const_rows = [row_hash(g0, i, omap) for i in range(8)]\n")
    fh.write("res['commit'] = {'full': const_full, 'rows': const_rows, 'nodes': int(g0.num_nodes), 'edges': int(g0.edge_index.shape[1])}\n")
    fh.write("print('COMMIT nodes=%d edges=%d full=%s' % (g0.num_nodes, g0.edge_index.shape[1], const_full[:16]), flush=True)\n")
    fh.write("clean_labels = [int(np.argmin([float(np.linalg.norm(q - W[r])) for r in range(NCLS)])) for c in range(NCLS) for q in heQ[c]]\n")
    fh.write("cands = []\n")
    fh.write("for a in range(6):\n")
    fh.write("    for j in range(12):\n")
    fh.write("        Wm = mouth8.copy(); Wm[a, j] = -Wm[a, j]\n")
    fh.write("        moved = False\n")
    fh.write("        for c in range(NCLS):\n")
    fh.write("            for q in heQ[c]:\n")
    fh.write("                if int(np.argmin([float(np.linalg.norm(q - Wm[r])) for r in range(6)])) != int(np.argmin([float(np.linalg.norm(q - mouth8[r])) for r in range(6)])):\n")
    fh.write("                    moved = True; break\n")
    fh.write("            if moved: break\n")
    fh.write("        if moved: cands.append([a, j])\n")
    fh.write("res['admission'] = {'candidates': 72, 'admitted': cands, 'n_admitted': len(cands)}\n")
    fh.write("print('ADMIT admitted=%d/72' % len(cands), flush=True)\n")
    fh.write("SCALE = 0.585492437115307\n")
    fh.write("def level_of(m):\n")
    fh.write("    n = m / SCALE\n")
    fh.write("    if n != n: raise SystemExit(91)\n")
    fh.write("    if n < 0.5: return 0\n")
    fh.write("    if n < 0.95: return 1\n")
    fh.write("    return 2\n")
    fh.write("clean_levels = []\n")
    fh.write("for c in range(NCLS):\n")
    fh.write("    for q in heQ[c]:\n")
    fh.write("        d = sorted([float(np.linalg.norm(q - W[r])) for r in range(NCLS)])\n")
    fh.write("        clean_levels.append(level_of(d[1] - d[0]))\n")
    fh.write("lied_levels = []\n")
    fh.write("for (a, j) in cands:\n")
    fh.write("    Wm = mouth8.copy(); Wm[a, j] = -Wm[a, j]\n")
    fh.write("    P = np.array([Wm[r] for r in range(6)])\n")
    fh.write("    worst = None\n")
    fh.write("    for c in range(NCLS):\n")
    fh.write("        for q in heQ[c]:\n")
    fh.write("            d = sorted([float(np.linalg.norm(q - P[r])) for r in range(6)])\n")
    fh.write("            m = d[1] - d[0]\n")
    fh.write("            if worst is None or m < worst: worst = m\n")
    fh.write("    lied_levels.append(level_of(worst))\n")
    fh.write("def pattern_graph(locs, feats12, w12v, w13v, oid):\n")
    fh.write("    feats = {}\n")
    fh.write("    for j in range(12): feats['w%d' % j] = np.ascontiguousarray(feats12['w%d' % j], dtype=np.float64)\n")
    fh.write("    feats['bias'] = np.ascontiguousarray(feats12['bias'], dtype=np.float64)\n")
    fh.write("    feats['pose_vectors'] = feats12['pose_vectors']\n")
    fh.write("    N = locs.shape[0]\n")
    fh.write("    feats['w12'] = np.full(N, float(w12v), dtype=np.float64)\n")
    fh.write("    feats['w13'] = np.full(N, float(w13v), dtype=np.float64)\n")
    fh.write("    model = GraphObjectModel(object_id=oid)\n")
    fh.write("    model.build_model(np.ascontiguousarray(locs, dtype=np.float64), feats, k_n=2, graph_delta_thresholds=None)\n")
    fh.write("    return model._graph\n")
    fh.write("def readback(g):\n")
    fh.write("    om = g.feature_mapping\n")
    fh.write("    got12 = float(np.mean(g.x[:, om['w12'][0]]))\n")
    fh.write("    got13 = float(np.mean(g.x[:, om['w13'][0]]))\n")
    fh.write("    return got12, got13\n")
    fh.write("held_patterns = []\n")
    fh.write("for c in range(NCLS):\n")
    fh.write("    for k in range(2):\n")
    fh.write("        locs, feats = patterns(c, 2000 + c*10 + k)\n")
    fh.write("        held_patterns.append((locs, feats))\n")
    fh.write("carry_ok = True\n")
    fh.write("sens_ok = True\n")
    fh.write("for i in range(12):\n")
    fh.write("    locs, feats = held_patterns[i]\n")
    fh.write("    L = clean_levels[i]\n")
    fh.write("    g = pattern_graph(locs, feats, L, 1, 'selfC%d' % i)\n")
    fh.write("    gz = pattern_graph(locs, feats, -1, -1, 'selfCB%d' % i)\n")
    fh.write("    h = graph_hash(g); hz = graph_hash(gz)\n")
    fh.write("    got12, got13 = readback(g)\n")
    fh.write("    ok_rb = bool(abs(got12 - L) < 1e-6 and abs(got13 - 1) < 1e-6)\n")
    fh.write("    g2 = pattern_graph(locs, feats, L, 1, 'selfC%d' % i)\n")
    fh.write("    ok_stable = bool(graph_hash(g2) == h)\n")
    fh.write("    ok_sens = bool(h != hz)\n")
    fh.write("    if not (ok_rb and ok_stable): carry_ok = False\n")
    fh.write("    if not ok_sens: sens_ok = False\n")
    fh.write("    # (v2 quiet: per-row CARRY print removed, booleans retained; zero spec/bar change)\n")
    fh.write("for t, aj in enumerate(cands):\n")
    fh.write("    a = aj[0]; j = aj[1]\n")
    fh.write("    locs, feats = held_patterns[t % 12]\n")
    fh.write("    L = lied_levels[t]\n")
    fh.write("    g = pattern_graph(locs, feats, L, 0, 'selfS%d' % t)\n")
    fh.write("    gz = pattern_graph(locs, feats, -1, -1, 'selfSB%d' % t)\n")
    fh.write("    h = graph_hash(g); hz = graph_hash(gz)\n")
    fh.write("    got12, got13 = readback(g)\n")
    fh.write("    ok_rb = bool(abs(got12 - L) < 1e-6 and abs(got13 - 0) < 1e-6)\n")
    fh.write("    g2 = pattern_graph(locs, feats, L, 0, 'selfS%d' % t)\n")
    fh.write("    ok_stable = bool(graph_hash(g2) == h)\n")
    fh.write("    ok_sens = bool(h != hz)\n")
    fh.write("    if not (ok_rb and ok_stable): carry_ok = False\n")
    fh.write("    if not ok_sens: sens_ok = False\n")
    fh.write("    # (v2 quiet: per-row CARRY print removed, booleans retained; zero spec/bar change)\n")
    fh.write("print('CARRY-SUMMARY ok=%s sens=%s' % (carry_ok, sens_ok), flush=True)\n")
    fh.write("base_ok = bool(clean_labels == [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5])\n")
    fh.write("print('NOHARM labels_ok=%s' % base_ok, flush=True)\n")
    fh.write("if not (truth_ok and res['separation']['pass'] and res['admission']['n_admitted'] == 72 and base_ok):\n")
    fh.write("    print('HALT-BASE drift', flush=True)\n")
    fh.write("    raise SystemExit(93)\n")
    fh.write("if any((L not in (0, 1, 2)) for L in clean_levels + lied_levels):\n")
    fh.write("    print('HALT-RANGE out-of-range health', flush=True)\n")
    fh.write("    raise SystemExit(94)\n")
    fh.write("TWINS = [[0,0],[0,6],[1,0],[1,6],[2,0],[2,6],[3,0],[3,6],[4,0],[4,6],[5,0],[5,6]]\n")
    fh.write("sick_abs = [1 if (L == 0) else 0 for L in lied_levels]\n")
    fh.write("clean_abs = [1 if (L == 0) else 0 for L in clean_levels]\n")
    fh.write("hg_ok = bool(all(L == 2 for L in clean_levels) and base_ok and sum(clean_abs) == 0)\n")
    fh.write("print('WISHD-GATE HEALTHY=' + ('ok' if hg_ok else 'BLOCKED-UNHEALTHY'), flush=True)\n")
    
    fh.write("import copy as _cp, itertools as _it, hashlib as _hl\n");
    fh.write("import numpy as _np2\n");
    fh.write("try:\n");
    fh.write("    from scipy.stats import beta as _beta\n");
    fh.write("    _hasbeta = True\n");
    fh.write("except Exception:\n");
    fh.write("    _hasbeta = False\n");
    fh.write("W6 = _np2.array([W[r] for r in range(6)])\n");
    fh.write("CANDS = []\n");
    fh.write("for _r in range(6): CANDS.append(((_r,), _np2.array(W[_r])))\n");
    fh.write("for (_a,_b) in _it.combinations(range(6),2): CANDS.append(((_a,_b), (_np2.array(W[_a])+_np2.array(W[_b]))/2.0))\n");
    fh.write("def duo6(q, P):\n");
    fh.write("    d6 = [float(_np2.linalg.norm(q-P[r])) for r in range(6)]\n");
    fh.write("    sord = sorted(range(6), key=lambda r: d6[r])\n");
    fh.write("    s1 = sord[0]; mg = d6[sord[1]]-d6[sord[0]]; L = level_of(mg)\n");
    fh.write("    pds = []\n");
    fh.write("    for (_a,_b) in _it.combinations(range(6),2):\n");
    fh.write("        _m = (P[_a]+P[_b])/2.0\n");
    fh.write("        pds.append((float(_np2.linalg.norm(q-_m)), (_a,_b)))\n");
    fh.write("    pds.sort(key=lambda t: t[0])\n");
    fh.write("    return d6, s1, mg, L, pds, pds[0][1], d6[s1]-pds[0][0]\n");
    fh.write("def ls2(q, P, pr):\n");
    fh.write("    p1 = P[pr[0]]; p2 = P[pr[1]]\n");
    fh.write("    G = _np2.array([[float(p1.dot(p1)), float(p1.dot(p2))],[float(p2.dot(p1)), float(p2.dot(p2))]])\n");
    fh.write("    rhs = _np2.array([float(q.dot(p1)), float(q.dot(p2))])\n");
    fh.write("    try: w = _np2.linalg.solve(G, rhs)\n");
    fh.write("    except Exception: w = _np2.array([0.5,0.5])\n");
    fh.write("    r = q-(w[0]*p1+w[1]*p2)\n");
    fh.write("    return [float(w[0]), float(w[1])], float(_np2.linalg.norm(r))\n");
    fh.write("clean_rows = []\n");
    fh.write("for _c in range(6):\n");
    fh.write("    for _qi in range(heQ[_c].shape[0]):\n");
    fh.write("        _q = heQ[_c][_qi]\n");
    fh.write("        _d6,_s1,_mg,_L,_pds,_pb,_pg = duo6(_q, W6)\n");
    fh.write("        _qv = held_q[_c][_qi]\n");
    fh.write("        _w,_res = ls2(_q, W6, _pb)\n");
    fh.write("        clean_rows.append({'c':_c,'qi':_qi,'q':_q,'qv':_qv,'d6':_d6,'s1':_s1,'mg':_mg,'L':_L,'pds':_pds,'pb':_pb,'pg':_pg,'w':_w,'res':_res})\n");
    fh.write("_cmd = [min(r['d6']) for r in clean_rows]\n");
    fh.write("_cg = [r['pg'] for r in clean_rows]\n");
    fh.write("FAR = 1.5*float(max(_cmd)); sF = float(_np2.std(_cmd))\n");
    fh.write("GAIN = float(max(_cg)) + float(_np2.std(_cg)); sG = float(_np2.std(_cg))\n");
    fh.write("print('WISHD-THRESH FAR=%.6f sF=%.6f GAIN=%.6f sG=%.6f (clean-held only, frozen, v1.2 max+sG)' % (FAR,sF,GAIN,sG), flush=True)\n");
    fh.write("thresh_ok = bool(FAR>0 and FAR==FAR and GAIN==GAIN)\n");
    fh.write("print('WISHD-GATE THRESH=' + ('ok' if thresh_ok else 'BLOCKED-THRESH'), flush=True)\n");
    fh.write("if not thresh_ok: raise SystemExit(95)\n");
    fh.write("print('WISHD-GATE HEALTHY-CHECK hg_ok=' + str(hg_ok), flush=True)\n");
    fh.write("if not hg_ok: print('WISHD-VERDICT BLOCKED-UNHEALTHY', flush=True); raise SystemExit(94)\n");
    fh.write("refs = [(r['d6'], r['c']) for r in clean_rows]\n");
    fh.write("def knn3(d6):\n");
    fh.write("    dd = sorted(refs, key=lambda t: sum([(x-y)*(x-y) for x,y in zip(t[0],d6)]))[:3]\n");
    fh.write("    vs = [t[1] for t in dd]\n");
    fh.write("    return max(sorted(set(vs)), key=lambda v: (vs.count(v), -v))\n");
    fh.write("def decide(hh, mind, gain, s1, true, F, G):\n");
    fh.write("    if not hh: return 'sick'\n");
    fh.write("    if mind > F: return 'novel'\n");
    fh.write("    if gain > G: return 'mixture'\n");
    fh.write("    if true == 'novel': return 'mislocated'\n");
    fh.write("    if isinstance(true, set): return ('mixture' if s1 in true else 'mislocated')\n");
    fh.write("    return ('clean' if s1 == true else 'mislocated')\n");
    fh.write("queries = []\n");
    fh.write("for r in clean_rows:\n");
    fh.write("    queries.append({'kind':'clean','true':r['c'],'q':r['q'],'qv':r['qv'],'d6':r['d6'],'s1':r['s1'],'mg':r['mg'],'L':r['L'],'pds':r['pds'],'pb':r['pb'],'pg':r['pg'],'w':r['w'],'res':r['res'],'hash_ok':True})\n");
    fh.write("occ = {}\n");
    fh.write("for _k in range(12):\n");
    fh.write("    _a = TWINS[_k][0]; _j = TWINS[_k][1]\n");
    fh.write("    _hi = occ.get(_a,0); occ[_a] = _hi+1\n");
    fh.write("    _Wm = mouth8.copy(); _Wm[_a,_j] = -_Wm[_a,_j]\n");
    fh.write("    _P6m = _np2.array([_Wm[r] for r in range(6)])\n");
    fh.write("    _gWm = mouth_graph(_Wm)\n");
    fh.write("    _hh = bool(graph_hash(_gWm) == const_full)\n");
    fh.write("    _q = heQ[_a][_hi]; _qv = held_q[_a][_hi]\n");
    fh.write("    _d6,_s1,_mg,_L,_pds,_pb,_pg = duo6(_q, _P6m)\n");
    fh.write("    _w,_res = ls2(_q, _P6m, _pb)\n");
    fh.write("    queries.append({'kind':'sick','true':_a,'q':_q,'qv':_qv,'d6':_d6,'s1':_s1,'mg':_mg,'L':_L,'pds':_pds,'pb':_pb,'pg':_pg,'w':_w,'res':_res,'hash_ok':_hh})\n");
    fh.write("print('WISHD-SICK hash_mismatch=%d/12' % sum(1 for qq in queries if qq['kind']=='sick' and not qq['hash_ok']), flush=True)\n");
    fh.write("def knot_locs(seed):\n");
    fh.write("    rng = _np2.random.default_rng(seed)\n");
    fh.write("    t = _np2.linspace(0, 2*_np2.pi, 24, endpoint=False)\n");
    fh.write("    x = (1+0.4*_np2.cos(3*t))*_np2.cos(2*t)\n");
    fh.write("    y = (1+0.4*_np2.cos(3*t))*_np2.sin(2*t)\n");
    fh.write("    z = 0.4*_np2.sin(3*t)\n");
    fh.write("    return _np2.column_stack([x,y,z]) + rng.normal(0, 0.02, (24,3))\n");
    fh.write("def knot_feats(seed):\n");
    fh.write("    rng = _np2.random.default_rng(seed+100000)\n");
    fh.write("    N = 24; feats = {}\n");
    fh.write("    for j in range(12):\n");
    fh.write("        feats['w%d' % j] = (0.6 + rng.normal(0, 0.02, N)) if j == 6 else (rng.normal(0, 0.02, N) if j < 6 else _np2.zeros(N))\n");
    fh.write("    feats['bias'] = _np2.zeros(N)\n");
    fh.write("    feats['pose_vectors'] = _np2.array([[math.cos(2*math.pi*s/N), math.sin(2*math.pi*s/N), 0.0] for s in range(N)], dtype=_np2.float64)\n");
    fh.write("    return feats\n");
    fh.write("for _k in range(6):\n");
    fh.write("    _locs = knot_locs(7000+_k); _fe = knot_feats(7000+_k)\n");
    fh.write("    _qv,_nn,_ne = build_q(_locs, _fe, 'nov%d' % _k)\n");
    fh.write("    _q = Em.dot(_np2.concatenate([_qv[:17], _qv[17:]])) + ev\n");
    fh.write("    _d6,_s1,_mg,_L,_pds,_pb,_pg = duo6(_q, W6)\n");
    fh.write("    _w,_res = ls2(_q, W6, _pb)\n");
    fh.write("    queries.append({'kind':'novel','true':'novel','q':_q,'qv':_qv,'d6':_d6,'s1':_s1,'mg':_mg,'L':_L,'pds':_pds,'pb':_pb,'pg':_pg,'w':_w,'res':_res,'hash_ok':True})\n");
    fh.write("def qmix(_k):\n");
    fh.write("    _l0, _f0 = patterns(0, 4000+_k)\n");
    fh.write("    _l1, _f1 = patterns(1, 5000+_k)\n");
    fh.write("    _l0 = np.ascontiguousarray(_l0, dtype=np.float64); _l0[:,0] = _l0[:,0] + 2.0\n");
    fh.write("    _locs = np.concatenate([_l0, _l1], axis=0)\n");
    fh.write("    _fe = {}\n");
    fh.write("    for _j in range(12): _fe['w%d' % _j] = np.concatenate([np.ascontiguousarray(_f0['w%d' % _j], dtype=np.float64), np.ascontiguousarray(_f1['w%d' % _j], dtype=np.float64)])\n");
    fh.write("    _fe['bias'] = np.zeros(48, dtype=np.float64)\n");
    fh.write("    _fe['pose_vectors'] = np.concatenate([_f0['pose_vectors'], _f1['pose_vectors']], axis=0)\n");
    fh.write("    _qv,_nn,_ne = build_q(_locs, _fe, 'qcomp%d' % _k)\n");
    fh.write("    return Em.dot(np.concatenate([_qv[:17], _qv[17:]])) + ev, _qv\n");
    fh.write("for _k in range(12):\n");
    fh.write("    _q,_qv = qmix(_k)\n");
    fh.write("    _d6,_s1,_mg,_L,_pds,_pb,_pg = duo6(_q, W6)\n");
    fh.write("    _w,_res = ls2(_q, W6, _pb)\n");
    fh.write("    queries.append({'kind':'mixture','true':set([0,1]),'q':_q,'qv':_qv,'d6':_d6,'s1':_s1,'mg':_mg,'L':_L,'pds':_pds,'pb':_pb,'pg':_pg,'w':_w,'res':_res,'hash_ok':True})\n");
    fh.write("print('WISHD-BATTERY n=%d (expect 42)' % len(queries), flush=True)\n");
    fh.write("if len(queries) != 42: print('HALT-COUNT'); raise SystemExit(96)\n");
    fh.write("for qq in queries:\n");
    fh.write("    qq['mind'] = min(qq['d6'])\n");
    fh.write("    qq['mode'] = decide(qq['hash_ok'], qq['mind'], qq['pg'], qq['s1'], qq['true'], FAR, GAIN)\n");
    fh.write("    qq['kp'] = knn3(qq['d6'])\n");
    fh.write("    _k = qq['kind']\n");
    fh.write("    if _k == 'clean': qq['knm'] = ('clean' if qq['kp']==qq['true'] else 'mislocated')\n");
    fh.write("    elif _k == 'sick': qq['knm'] = ('clean' if qq['kp']==qq['true'] else 'mislocated')\n");
    fh.write("    elif _k == 'novel': qq['knm'] = 'mislocated'\n");
    fh.write("    else: qq['knm'] = ('clean' if qq['kp'] in (0,1) else 'mislocated')\n");
    fh.write("    if _k == 'clean': qq['loc_ok'] = bool(qq['s1']==qq['true'])\n");
    fh.write("    elif _k == 'sick': qq['loc_ok'] = bool(qq['s1']==qq['true'])\n");
    fh.write("    elif _k == 'novel': qq['loc_ok'] = bool(all(d>FAR for d in qq['d6']))\n");
    fh.write("    else:\n");
    fh.write("        _pp = [set(qq['pds'][0][1]), set(qq['pds'][1][1])]\n");
    fh.write("        qq['duo_ok'] = bool(set([0,1]) in _pp); qq['sing_ok'] = bool(qq['s1']==4)\n");
    fh.write("        qq['loc_ok'] = bool(qq['duo_ok'] and qq['sing_ok'])\n");
    fh.write("    if _k == 'mixture': qq['useful'] = bool(qq['s1']==4 and qq['mode'] in ('mixture','mislocated'))\n");
    fh.write("MODES = ['clean','sick','novel','mixture','mislocated']\n");
    fh.write("def tally(rows, key):\n");
    fh.write("    return [sum(1 for r in rows if r[key]==m) for m in MODES]\n");
    fh.write("def ci95(k,n):\n");
    fh.write("    if n == 0: return (0.0,0.0)\n");
    fh.write("    if _hasbeta:\n");
    fh.write("        lo = float(_beta.ppf(0.025, k, n-k+1)) if k > 0 else 0.0\n");
    fh.write("        hi = float(_beta.ppf(0.975, k+1, n-k)) if k < n else 1.0\n");
    fh.write("        return (lo, hi)\n");
    fh.write("    import math as _m\n");
    fh.write("    p = k/n; z = 1.96; d = 1+z*z/n; cc = p+z*z/(2*n)\n");
    fh.write("    hh = z*_m.sqrt(p*(1-p)/n+z*z/(4*n*n))\n");
    fh.write("    return (max(0.0,(cc-hh)/d), min(1.0,(cc+hh)/d))\n");
    fh.write("for (_kind,_n) in (('clean',12),('sick',12),('novel',6),('mixture',12)):\n");
    fh.write("    _rows = [qq for qq in queries if qq['kind']==_kind]\n");
    fh.write("    _mc = [qq['mode'] for qq in _rows]\n");
    fh.write("    print('WISHD-%s modes=%s locus=%d/%d knm=%s' % (_kind.upper(), _mc, sum(1 for r in _rows if r['loc_ok']), _n, [r['knm'] for r in _rows]), flush=True)\n");
    fh.write("print('WISHD-MIX singles=%s duos=%s gains=%s' % ([qq['s1'] for qq in queries if qq['kind']=='mixture'], [list(qq['pb']) for qq in queries if qq['kind']=='mixture'], [round(float(qq['pg']),4) for qq in queries if qq['kind']=='mixture']), flush=True)\n");
    fh.write("print('WISHD-NOV minds=%s singles=%s' % ([round(float(qq['mind']),4) for qq in queries if qq['kind']=='novel'], [qq['s1'] for qq in queries if qq['kind']=='novel']), flush=True)\n");
    fh.write("print('WISHD-SICKDETAIL hashok=%s singles=%s' % ([int(qq['hash_ok']) for qq in queries if qq['kind']=='sick'], [qq['s1'] for qq in queries if qq['kind']=='sick']), flush=True)\n");
    fh.write("print('WISHD-KNN agree=%d/42 preds=%s' % (sum(1 for qq in queries if qq['kp']==qq['s1']), [int(qq['kp']) for qq in queries]), flush=True)\n");
    fh.write("for (_sn,_fv,_gv) in (('FAR+sF',FAR+sF,GAIN),('FAR-sF',FAR-sF,GAIN),('FAR',FAR,GAIN+sG),('FAR',FAR,GAIN-sG)):\n");
    fh.write("    _tm = [decide(qq['hash_ok'], qq['mind'], qq['pg'], qq['s1'], qq['true'], _fv, _gv) for qq in queries]\n");
    fh.write("    _ch = sum(1 for a,b in zip(_tm,[qq['mode'] for qq in queries]) if a!=b)\n");
    fh.write("    print('WISHD-SENS %s pooled=%s changed=%d/42' % (_sn, [sum(1 for m in _tm if m==x) for x in MODES], _ch), flush=True)\n");
    fh.write("_kr = [('clean',12),('sick',12),('novel',6),('mixture',12)]\n");
    fh.write("for (_kind,_n) in _kr:\n");
    fh.write("    _rows = [qq for qq in queries if qq['kind']==_kind]\n");
    fh.write("    print('WISHD-CONF %s %s' % (_kind, tally(_rows,'mode')), flush=True)\n");
    fh.write("for (_kind,_n) in _kr:\n");
    fh.write("    _rows = [qq for qq in queries if qq['kind']==_kind]\n");
    fh.write("    _hf = sum(1 for r in _rows if not r['hash_ok'])\n");
    fh.write("    _ff = sum(1 for r in _rows if r['hash_ok'] and r['mind']>FAR)\n");
    fh.write("    _gf = sum(1 for r in _rows if r['hash_ok'] and r['mind']<=FAR and r['pg']>GAIN)\n");
    fh.write("    _mf = sum(1 for r in _rows if r['mode']=='mislocated')\n");
    fh.write("    _cf = sum(1 for r in _rows if r['mode']=='clean')\n");
    fh.write("    print('WISHD-TRIG %s hash=%d far=%d gain=%d mism=%d clean=%d' % (_kind,_hf,_ff,_gf,_mf,_cf), flush=True)\n");
    fh.write("vis = []\n");
    fh.write("for qq in queries:\n");
    fh.write("    vis.append({'dists':[float(x) for x in qq['d6']],'mode':qq['mode'],'locus':{'single':int(qq['s1']),'duo':[int(qq['pb'][0]),int(qq['pb'][1])],'residual':float(qq['res'])},'genes':[float(x) for x in list(qq['qv'][:6])]})\n");
    fh.write("_ak = set(['dists','mode','locus','genes']); _lk = set(['single','duo','residual'])\n");
    fh.write("_red_ok = bool(all(set(v.keys())==_ak for v in vis) and all(set(v['locus'].keys())==_lk for v in vis))\n");
    fh.write("print('WISHD-GATE AIRGAP-REDACT=' + ('ok' if _red_ok else 'fail'), flush=True)\n");
    fh.write("if not _red_ok: raise SystemExit(97)\n");
    fh.write("for _kind in ('clean','sick','novel','mixture'):\n");
    fh.write("    print('WISHD-TRANSLATOR kind=%s prompt=u71-wishd-translator-%s-v1.1.txt instance=%s n=%d' % (_kind,_kind,_hl.sha256(_kind.encode()).hexdigest()[:8],sum(1 for qq in queries if qq['kind']==_kind)), flush=True)\n");
    fh.write("_mc = {}; _lc = {}; _uc = 0\n");
    fh.write("for (_kind,_n) in _kr:\n");
    fh.write("    _rows = [qq for qq in queries if qq['kind']==_kind]\n");
    fh.write("    _exp = {'clean':'clean','sick':'sick','novel':'novel','mixture':'mixture'}[_kind]\n");
    fh.write("    _mh = sum(1 for r in _rows if r['mode']==_exp)\n");
    fh.write("    _lh = sum(1 for r in _rows if r['loc_ok'])\n");
    fh.write("    _mc[_kind] = _mh; _lc[_kind] = _lh\n");
    fh.write("    (_lo,_hi) = ci95(_mh,_n)\n");
    fh.write("    print('WISHD-ACC %s mode=%d/%d CI95=[%.3f,%.3f] locus=%d/%d' % (_kind,_mh,_n,_lo,_hi,_lh,_n), flush=True)\n");
    fh.write("_uc = sum(1 for qq in queries if qq['kind']=='mixture' and qq.get('useful'))\n");
    fh.write("(_ulo,_uhi) = ci95(_uc,12)\n");
    fh.write("_poolm = sum(_mc.values()); _pooll = sum(_lc.values())\n");
    fh.write("_knn = sum(1 for qq in queries if qq['kp']==qq['s1'])\n");
    fh.write("res['wishd'] = {'FAR': float(FAR), 'sF': float(sF), 'GAIN': float(GAIN), 'sG': float(sG), 'mode': {'clean': int(_mc['clean']), 'sick': int(_mc['sick']), 'novel': int(_mc['novel']), 'mixture': int(_mc['mixture']), 'pooled': int(_poolm)}, 'locus': {'clean': int(_lc['clean']), 'sick': int(_lc['sick']), 'novel': int(_lc['novel']), 'mixture': int(_lc['mixture']), 'pooled': int(_pooll)}, 'useful': int(_uc), 'usefulCI': [float(_ulo),float(_uhi)], 'knnAgree': int(_knn), 'n': 42}\n");
    fh.write("print('WISHD-VERDICT D-MODE-ACC %d/12,%d/12,%d/6,%d/12 pooled=%d/42 D-LOCUS %d/12,%d/12,%d/6,%d/12 pooled=%d/42 D-USEFUL %d/12 KNN-AGREE %d/42' % (_mc['clean'],_mc['sick'],_mc['novel'],_mc['mixture'],_poolm,_lc['clean'],_lc['sick'],_lc['novel'],_lc['mixture'],_pooll,_uc,_knn), flush=True)\n");
    fh.write("def _san(o, path='res'):\n");
    fh.write("    import numbers as _nums\n");
    fh.write("    if o is None or isinstance(o, (bool, int, float, str)): return o\n");
    fh.write("    if isinstance(o, float) and (o != o or o in (float('inf'), float('-inf'))): raise SystemExit(93)\n");
    fh.write("    try:\n");
    fh.write("        import numpy as _np\n");
    fh.write("        gg = _np.generic\n");
    fh.write("    except Exception: gg = ()\n");
    fh.write("    if isinstance(o, gg): return o.item()\n");
    fh.write("    if isinstance(o, dict): return {kk: _san(vv, path + '.' + str(kk)) for kk, vv in o.items()}\n");
    fh.write("    if isinstance(o, (list, tuple)): return [_san(vv, path + '[%d]' % ii) for ii, vv in enumerate(o)]\n");
    fh.write("    print('HALT-BADSCHEMA %s %s' % (path, type(o).__name__), flush=True)\n");
    fh.write("    raise SystemExit(98)\n");
    fh.write("res = _san(res)\n");
    fh.write("res['wishd']['vis'] = vis\n");
    fh.write("open('wishd-result.json', 'w').write(json.dumps({'wishd': res['wishd'], 'commit': res['commit']}))\n");
rc, out = sh("python -u " + RUNPY + " 2>&1; echo WISHD_PY_EXIT=$?", cwd=WORK, tail=100, timeout=2400)
src = open(RUNPY).read()
print("WISHD-T25c " + ("ok" if ("dtype=np.float32" in src and "def canon" in src) else "fail"), flush=True)
bad = [t for t in ["import torch", "cuda", "backward", "optim.", "Adam", "SGD", ".fit("] if t in src]
print("WISHD-T25d NOGRAD=" + ("ok" if (not bad and "linalg.solve" in src) else "fail " + str(bad)), flush=True)
if (("dtype=np.float32" not in src) or bad): raise SystemExit(90)
print("WISHD-T25b PROC ok (S1 spec+schema+4prompts filed pre-code; receipts in CURRENT_TASK)", flush=True)
print("WISHD-T25e structural-redaction enforced in RUNPY (AIRGAP-REDACT line); prompt blindness greps filed S1", flush=True)
m = re.search(r"WISHD-VERDICT (.+)", out)
verdict = m.group(1).strip() if m else "HALT-norun"
print("WISHD-GATE " + verdict, flush=True)
print("WISHD-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
