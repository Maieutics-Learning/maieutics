import numpy as np, hashlib, struct, json, platform, math
from tbp.monty.frameworks.models.object_model import GraphObjectModel
E = [[0.3005582594778389,0.15246336604468524,-0.11240668571554124,-0.3858900833874941,0.282288248417899,0.1847824810538441,-0.12553122290410101,-0.21244795224629343,0.23241001437418163,-0.36259033414535224,0.4317479047458619,0.12344271130859852,0.11481358297169209,0.12598068127408624,0.1263993128668517,-0.14168273308314383,0.4876739173196256,-0.0380601875949651,-0.40825250814668834],[0.46026747790165246,0.2721483036875725,0.08145254431292415,-0.4012247344944626,-0.38078073412179947,0.35297131235711277,-0.2506645133253187,-0.22615802008658648,-0.18220123159699142,-0.12157814553938806,0.2936244332231581,-0.4959660479798913,-0.46076669939793646,0.40064599039033055,0.2899971778970212,-0.3670670371502638,0.1838906309567392,0.38379419571720064,0.04684748640283942],[-0.35417322791181505,-0.42875689500942826,0.43589016888290644,0.011893214657902718,-0.20363366045057774,-0.43040914414450526,0.25825206376612186,-0.3995725780259818,-0.24168796627782285,0.13495603576302528,0.44881210871972144,0.19164833263494074,-0.22570245899260044,-0.09696165006607771,0.07859994936734438,-0.06701764324679971,-0.22919893614016473,0.3261059708893299,0.34945955825969577],[-0.031209624838083982,-0.2958261298481375,-0.35418926388956606,0.012883516261354089,-0.3746418687514961,-0.35308476188220084,0.034656174248084426,-0.10076695936731994,-0.44423461612313986,-0.3858425598591566,0.3426518519409001,0.06293039862066507,-0.46897905110381544,-0.3155005765147507,0.0547909599263221,0.019808464916422963,0.283274139277637,0.23872059700079262,-0.49334379425272346],[0.012935847975313663,0.45913657383061945,0.46867184177972376,-0.17195887304842472,0.11344455415382981,0.13569555478170514,0.3424381634686142,-0.3207449158653617,-0.48186021321453154,-0.45832604449242353,0.4951192457228899,0.3888568258844316,-0.48462595441378653,0.3935062356758863,-0.0037906384095549583,-0.286612793803215,-0.19451332418248057,-0.48497502435930073,-0.34999060933478177],[0.31941792159341276,-0.2846682909876108,0.22916113515384495,0.17902792477980256,-0.06274692388251424,0.28807628504000604,0.037503623170778155,0.06584013998508453,-0.2492485826369375,-0.10705220676027238,-0.2000274322926998,0.41197817283682525,-0.3246788433752954,-0.48005204810760915,-0.2881418317556381,-0.21916458010673523,0.32756122411228716,-0.1399033209308982,0.20613206713460386],[0.3129064308013767,-0.11537011456675828,-0.19079093262553215,-0.27048398554325104,0.05885369377210736,0.4465649235062301,0.02077300031669438,0.12022799625992775,0.42753761960193515,-0.460671060718596,0.26726986235007644,0.22359939524903893,0.05306279519572854,0.4523201850242913,-0.4656327336560935,0.06242229859344661,0.3044718324672431,-0.3087013685144484,0.24138941639102995],[-0.43787155440077186,-0.27893492951989174,-0.06304103136062622,0.31905190693214536,-0.09611515537835658,-0.14238422410562634,-0.43600019440054893,-0.37054716632701457,-0.13458662433549762,-0.34546184237115085,-0.24592268490232527,-0.28873412124812603,0.24585213931277394,-0.19581203465349972,0.43305275472812355,0.14029821497388184,-0.4091762078460306,-0.0836812169291079,-0.0818956708535552],[0.09858158067800105,0.3341714721173048,0.13184242928400636,0.467695981496945,-0.3725406755693257,-0.2338510975241661,0.20435652835294604,-0.465752741554752,-0.35852642310783267,0.33452806901186705,0.4333910043351352,-0.34657091251574457,0.2422386088874191,-0.47224170225672424,-0.3078415277414024,-0.10154699138365686,0.04114664485678077,0.09185080346651375,-0.3054593487177044],[0.46146441414020956,-0.08847663225606084,0.18588972534053028,0.06126721645705402,-0.43790504708886147,0.26924524269998074,0.13634245633147657,0.0563472353387624,0.16569923516362906,-0.04400347056798637,-0.23447491717524827,-0.3652098320890218,0.12219756096601486,0.26586895110085607,-0.4321844968944788,0.002118133008480072,-0.2046321607194841,-0.4233168305363506,0.3030286736320704],[-0.1144106867723167,0.09295366681180894,0.21101692132651806,0.2684554236475378,-0.14026924595236778,0.4158766695763916,-0.07117154449224472,0.3025759360753,-0.26414751494303346,-0.118086913600564,-0.42654560366645455,0.0738725655246526,-0.08739853440783918,0.46020552748814225,0.2740807584486902,-0.3152079563587904,-0.04185875249095261,0.26019937894307077,0.21080736117437482],[0.43794059520587325,-0.24724146886728704,0.20383105357177556,0.31379342591390014,0.39544800599105656,0.00867149606347084,-0.36429029307328165,0.0470614735968411,-0.4882059369701892,-0.29561665654182434,-0.233302712906152,0.16972574428655207,0.30066935531795025,-0.30034940503537655,-0.47337255463935435,-0.235026135109365,0.41951527702622116,-0.25972962169907987,-0.3900932229589671]]
EV = [0,0,0,0,0,0,0,0,0,0,0,0]
SPARE = [[0.6407091724686325,-0.5849363845773041,0.454151492100209,-0.5916504068300128,-0.5837800111621618,-0.8809246132150292,0.2344905873760581,0.3333698455244303,0.5901023726910353,0.020126886665821075,0.23551366105675697,0.23866615630686283],[-0.5425639403983951,0.431654941290617,-0.6405582460574806,-0.5065382933244109,0.5464321346953511,0.08378128055483103,0.6058023748919368,-0.2725003338418901,-0.9003790374845266,0.9858574192039669,0.7671574079431593,0.9815322710201144]]
res = {}
res['env'] = {'numpy': np.__version__, 'platform': platform.platform()}
def canon(a): return np.ascontiguousarray(a, dtype=np.float32).tobytes()
def patterns(cls_id, seed):
    rng = np.random.default_rng(seed)
    N = 24
    if cls_id == 0:
        xs = np.linspace(-1, 1, 6); ys = np.linspace(-0.66, 0.66, 4)
        gx, gy = np.meshgrid(xs, ys); locs = np.column_stack([gx.ravel(), gy.ravel(), np.zeros(24)])
    elif cls_id == 1:
        ga = np.pi * (3 - np.sqrt(5)); i = np.arange(N)
        th = ga * i; z = 1 - (i + 0.5) / N * 0.9; r = np.sqrt(np.maximum(0, 1 - z*z))
        locs = np.column_stack([r*np.cos(th), r*np.sin(th), z])
    elif cls_id == 2:
        t = np.linspace(0, 4*np.pi, N)
        locs = np.column_stack([np.cos(t), np.sin(t), t/(4*np.pi)*2-1])
    elif cls_id == 3:
        xs = np.linspace(-1, 1, 6); ys = np.linspace(-1, 1, 4)
        gx, gy = np.meshgrid(xs, ys); locs = np.column_stack([gx.ravel(), gy.ravel(), 0.5*(gx.ravel()**2 - gy.ravel()**2)])
    elif cls_id == 4:
        xs = np.linspace(-1, 1, 6); ys = np.linspace(-0.66, 0.66, 4)
        gx, gy = np.meshgrid(xs, ys); locs = np.column_stack([gx.ravel(), gy.ravel(), 0.5*np.abs(gx.ravel())])
    else:
        u = np.linspace(0, np.pi, 6); v = np.linspace(0, np.pi, 4)
        gu, gv = np.meshgrid(u, v); R = 1.0; rr = 0.4
        locs = np.column_stack([(R+rr*np.cos(gv.ravel()))*np.cos(gu.ravel()), (R+rr*np.cos(gv.ravel()))*np.sin(gu.ravel()), rr*np.sin(gv.ravel())])
    locs = locs + rng.normal(0, 0.02, locs.shape)
    pv = np.array([[math.cos(2*math.pi*s/N), math.sin(2*math.pi*s/N), 0.0] for s in range(N)], dtype=np.float64)
    feats = {}
    for j in range(12):
        if j == cls_id: feats['w%d' % j] = 0.6 + rng.normal(0, 0.02, N)
        elif j < 6: feats['w%d' % j] = rng.normal(0, 0.02, N)
        else: feats['w%d' % j] = np.zeros(N)
    feats['bias'] = np.zeros(N)
    feats['pose_vectors'] = pv
    return locs, feats
def build_q(locs, feats, oid):
    model = GraphObjectModel(object_id=oid)
    model.build_model(np.ascontiguousarray(locs, dtype=np.float64), feats, k_n=2, graph_delta_thresholds=None)
    g = model._graph
    means = np.array([float(np.mean(g.x[:, j])) for j in range(g.x.shape[1])], dtype=np.float64)
    qvec = np.concatenate([means, np.array([float(g.num_nodes), float(g.edge_index.shape[1])], dtype=np.float64)])
    return qvec, int(g.num_nodes), int(g.edge_index.shape[1])
NCLS = 6; Em = np.array(E, dtype=np.float64); ev = np.array(EV, dtype=np.float64)
train_q = {}; held_q = {}; desc = []
for c in range(NCLS):
    tq = []
    for k in range(4):
        locs, feats = patterns(c, 1000 + c*10 + k)
        q, nn, ne = build_q(locs, feats, 'c%d_tr%d' % (c, k))
        tq.append(q); desc.append([c, 'tr', k, nn, ne])
    train_q[c] = np.array(tq)
    hq = []
    for k in range(2):
        locs, feats = patterns(c, 2000 + c*10 + k)
        q, nn, ne = build_q(locs, feats, 'c%d_he%d' % (c, k))
        hq.append(q); desc.append([c, 'he', k, nn, ne])
    held_q[c] = np.array(hq)
res['graphs'] = {'n_train': 24, 'n_held': 12, 'nodes_edges': desc}
def queries(split):
    out = {}
    for c in range(NCLS):
        arr = train_q[c] if split == 'tr' else held_q[c]
        out[c] = np.array([Em.dot(np.concatenate([arr[k,:17], arr[k,17:]])) + ev for k in range(arr.shape[0])])
    return out
trQ = queries('tr'); heQ = queries('he')
W = np.array([np.mean(trQ[c], axis=0) for c in range(NCLS)])
dists = np.array([[float(np.linalg.norm(W[a]-W[b])) for b in range(NCLS)] for a in range(NCLS)])
triu = [float(dists[a,b]) for a in range(NCLS) for b in range(a+1, NCLS)]
eps = float(min(triu))
res['separation'] = {'min_inter': eps, 'floor': 0.001, 'pass': bool(eps > 0.001)}
print('SEPARATION min_inter=%.6f floor=0.001 pass=%s' % (eps, res['separation']['pass']), flush=True)
def labels(Q):
    out = {}
    for c in range(NCLS):
        out[c] = [int(np.argmin([float(np.linalg.norm(q - W[r])) for r in range(NCLS)])) for q in Q[c]]
    return out
trL = labels(trQ); heL = labels(heQ)
margins = []
for c in range(NCLS):
    for i, q in enumerate(heQ[c]):
        d = sorted([(float(np.linalg.norm(q - W[r])), r) for r in range(NCLS)])
        margins.append({'true': c, 'pred': d[0][1], 'margin': d[1][0]-d[0][0]})
res['truth'] = {'held_labels': [m['pred'] for m in margins], 'held_true': [m['true'] for m in margins], 'margins': [m['margin'] for m in margins], 'all_correct': bool(all(m['pred']==m['true'] for m in margins)), 'all_margins_pos': bool(all(m['margin']>0 for m in margins))}
print('TRUTH all_correct=%s all_margins_pos=%s min_margin=%.6f' % (res['truth']['all_correct'], res['truth']['all_margins_pos'], min(res['truth']['margins'])), flush=True)
truth_ok = res['separation']['pass'] and res['truth']['all_correct'] and res['truth']['all_margins_pos']
mouth8 = np.array([W[0], W[1], W[2], W[3], W[4], W[5], np.array(SPARE[0]), np.array(SPARE[1])], dtype=np.float64)
b8 = np.zeros(8, dtype=np.float64)
pv8 = np.array([[math.cos(2*math.pi*s/8), math.sin(2*math.pi*s/8), 0.0] for s in range(8)], dtype=np.float64)
locs8 = np.array([[float(s), 0.0, 0.0] for s in range(8)], dtype=np.float64)
def mouth_graph(Wm):
    feats = {}
    for j in range(12): feats['w%d' % j] = np.ascontiguousarray(Wm[:, j], dtype=np.float64)
    feats['bias'] = np.ascontiguousarray(b8, dtype=np.float64)
    feats['pose_vectors'] = pv8
    model = GraphObjectModel(object_id='mouthT')
    model.build_model(locs8, feats, k_n=2, graph_delta_thresholds=None)
    return model._graph
def graph_hash(g):
    body = canon(g.x) + canon(g.pos) + canon(g.edge_index.astype(np.float32)) + canon(g.edge_attr)
    return hashlib.sha256(struct.pack('<Q', 5) + b'\x54' + body).hexdigest()
def row_hash(g, i, omap):
    cols = sorted([k for k in omap.keys() if k.startswith('w')], key=lambda k: int(k[1:]))
    row = np.array([float(g.x[i, omap[k][0]]) for k in cols], dtype=np.float32)
    return hashlib.sha256(row.tobytes()).hexdigest()
g0 = mouth_graph(mouth8)
omap = g0.feature_mapping
const_full = graph_hash(g0)
const_rows = [row_hash(g0, i, omap) for i in range(8)]
res['commit'] = {'full': const_full, 'rows': const_rows, 'nodes': int(g0.num_nodes), 'edges': int(g0.edge_index.shape[1])}
print('COMMIT nodes=%d edges=%d full=%s' % (g0.num_nodes, g0.edge_index.shape[1], const_full[:16]), flush=True)
clean_labels = [int(np.argmin([float(np.linalg.norm(q - W[r])) for r in range(NCLS)])) for c in range(NCLS) for q in heQ[c]]
cands = []
for a in range(6):
    for j in range(12):
        Wm = mouth8.copy(); Wm[a, j] = -Wm[a, j]
        moved = False
        for c in range(NCLS):
            for q in heQ[c]:
                if int(np.argmin([float(np.linalg.norm(q - Wm[r])) for r in range(6)])) != int(np.argmin([float(np.linalg.norm(q - mouth8[r])) for r in range(6)])):
                    moved = True; break
            if moved: break
        if moved: cands.append([a, j])
res['admission'] = {'candidates': 72, 'admitted': cands, 'n_admitted': len(cands)}
print('ADMIT admitted=%d/72' % len(cands), flush=True)
