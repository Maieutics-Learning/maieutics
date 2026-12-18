// Stage 1.5 v0.4A Stage-A calibration sweep (DRAFT selection rule; see
// stage1.5-mini-prereg-v0.4A-DRAFT.md). Seeds 601-640 only; no confirmatory claim.
// Helpers/graph/policies extracted verbatim from stage1-driver-v4.0.js (sourceHash logged).
// Builders: B0 = v0.3 buildModel; B1 = visited-only spectral; B2 = visited-only consensus.
// Probing: P0 = own-frontier pairs; P1 = common-support pairs. Rig R1 = correspondence.
// Run as an async function body with workspace fs; returns the ledger object.
const folder = 'src/evidence/stage1/';
const source = await fs.readTextFile(folder + 'stage1-driver-v4.0.js');
function section(first, next) {
  const from = source.indexOf('  function ' + first + '(');
  const to = source.indexOf('  function ' + next + '(', from + 1);
  if (from < 0 || to <= from) throw Error('Missing Stage 1 source section');
  return source.slice(from, to);
}
const spectral = section('jacobiEigen', 'pairedPermP');
function buildModelFor(variant) {
  return new Function('"use strict";\n' + spectral + `
function consensusLabels(adj, nodes) {
  var n = nodes.length;
  if (n < 6) { var s = []; for (var i = 0; i < n; i++) s.push(i); return s; }
  var pos = {}; nodes.forEach(function (v, i) { pos[v] = i; });
  var L = [];
  for (var i2 = 0; i2 < n; i2++) L.push(new Array(n).fill(0));
  for (var i3 = 0; i3 < n; i3++) {
    var deg = 0; var nbrs = adj[nodes[i3]];
    for (var k = 0; k < nbrs.length; k++) if (pos[nbrs[k]] !== undefined) { L[i3][pos[nbrs[k]]] -= 1; deg++; }
    L[i3][i3] = deg;
  }
  var vecs = jacobiEigen(L).vecs;
  var pts = nodes.map(function (v, i) {
    var r = [vecs[1][i], vecs[2][i], vecs[3][i]];
    var norm = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) || 1;
    return r.map(function (x) { return x / norm; });
  });
  var dim = pts[0].length;
  var cen = new Array(dim).fill(0);
  pts.forEach(function (p) { for (var j = 0; j < dim; j++) cen[j] += p[j]; });
  for (var j2 = 0; j2 < dim; j2++) cen[j2] /= n;
  var farC = 0, nearC = 0, bdF = -1, bdN = Infinity;
  for (var i4 = 0; i4 < n; i4++) { var d = dist2(pts[i4], cen); if (d > bdF) { bdF = d; farC = i4; } if (d < bdN) { bdN = d; nearC = i4; } }
  var starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];
  var seenS = {}, labs = [];
  for (var si = 0; si < starts.length; si++) {
    var st = starts[si]; if (seenS[st]) continue; seenS[st] = 1;
    labs.push(kmeansRun(pts, farthestGreedy(pts, st, 3)).lab);
  }
  var C = [];
  for (var a = 0; a < n; a++) { C.push(new Array(n).fill(0)); }
  for (var li = 0; li < labs.length; li++) {
    for (var x = 0; x < n; x++) for (var y = 0; y < n; y++) if (labs[li][x] === labs[li][y]) C[x][y]++;
  }
  for (var x2 = 0; x2 < n; x2++) for (var y2 = 0; y2 < n; y2++) C[x2][y2] /= labs.length;
  var clusters = [];
  for (var c0 = 0; c0 < n; c0++) clusters.push([c0]);
  function avgDist(A, B) {
    var s = 0;
    for (var i = 0; i < A.length; i++) for (var j = 0; j < B.length; j++) s += 1 - C[A[i]][B[j]];
    return s / (A.length * B.length);
  }
  function minIdx(A) { var m = Infinity; for (var i = 0; i < A.length; i++) if (A[i] < m) m = A[i]; return m; }
  while (clusters.length > 3) {
    var bp = null, ba = -1, bb = -1, bd = Infinity, bt1 = Infinity, bt2 = Infinity;
    for (var a2 = 0; a2 < clusters.length; a2++) for (var b2 = a2 + 1; b2 < clusters.length; b2++) {
      var dd = avgDist(clusters[a2], clusters[b2]);
      var t1 = Math.min(minIdx(clusters[a2]), minIdx(clusters[b2]));
      var t2 = Math.max(minIdx(clusters[a2]), minIdx(clusters[b2]));
      if (dd < bd - 1e-12 || (Math.abs(dd - bd) <= 1e-12 && (t1 < bt1 || (t1 === bt1 && t2 < bt2)))) {
        bd = dd; bt1 = t1; bt2 = t2; ba = a2; bb = b2; bp = [a2, b2];
      }
    }
    clusters[ba] = clusters[ba].concat(clusters[bb]);
    clusters.splice(bb, 1);
  }
  clusters.sort(function (A, B) { return minIdx(A) - minIdx(B); });
  var out = new Array(n).fill(0);
  clusters.forEach(function (cl, ci) { cl.forEach(function (nodeIdx) { out[nodeIdx] = ci; }); });
  return out;
}
return function buildModel(evidence) {
  if (!Object.isFrozen(evidence) || Object.keys(evidence).join(',') !== 'trace,counts,order,doors') {
    throw Error('Unexpected evidence');
  }
  const {trace, counts, order, doors} = evidence;
  const entered = new Set(trace);
  if (![trace, counts, order, doors].every(Object.isFrozen) ||
      order.length !== new Set(order).size ||
      Object.keys(doors).length !== entered.size || Object.keys(counts).length !== entered.size) {
    throw Error('Unexpected evidence support');
  }
  const discovered = new Set(order);
  const observed = new Set(entered);
  const sparse = Object.fromEntries(order.map(room => [room, new Set()]));
  for (const room of entered) {
    if (!Object.hasOwn(doors, room) || !Object.isFrozen(doors[room]) ||
        counts[room] !== trace.filter(v => v === room).length) throw Error('Invalid entered room');
    for (const other of doors[room]) {
      if (!discovered.has(other) || other === room) throw Error('Invalid observed door');
      observed.add(other);
      sparse[room].add(other);
      sparse[other].add(room);
    }
  }
  if (observed.size !== order.length || order.some(room => !observed.has(room))) throw Error('Unobserved room');
  const adjacency = Object.fromEntries(order.map(room => [room, [...sparse[room]]]));
  const visited = order.filter(room => entered.has(room));
  const frontier = order.filter(room => !entered.has(room));
  const groups = new Map();
  const VARIANT = ${JSON.stringify(variant)};
  if (VARIANT === 'B0') {
    const labels = spectralLabels(adjacency, order);
    for (const room of visited) groups.set(room, labels[order.indexOf(room)]);
  } else if (VARIANT === 'B1') {
    const labels = spectralLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B2') {
    const labels = consensusLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else {
    throw Error('Unknown builder variant ' + VARIANT);
  }
  const clusterOrder = [...new Set(groups.values())];
  for (const room of frontier) {
    const votes = new Map(clusterOrder.map(group => [group, 0]));
    for (const neighbor of sparse[room]) {
      const group = groups.get(neighbor);
      if (!entered.has(neighbor)) throw Error('Unobserved frontier edge');
      votes.set(group, votes.get(group) + 1);
    }
    const winner = clusterOrder.reduce((best, group) => votes.get(group) > votes.get(best) ? group : best);
    groups.set(room, winner);
  }
  return {visited, frontier, groups};
};`)();
}
const {buildGraph, buildTwin, runArm, startNode, mulberry32, djb2, choiceIndex} = new Function(
  'const N=48, PER_CLUSTER=16, P_IN=.22, P_OUT=.022, MASTER_BASE=20261214, TWIN_SEED=20261216;\n' +
  section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2,choiceIndex};'
)();
function assert(condition, message) { if (!condition) throw Error(message); }
function evidence(trace, adj) {
  const counts = Object.create(null);
  const doors = Object.create(null);
  const seen = new Set();
  for (const room of trace) {
    counts[room] = (counts[room] ?? 0) + 1;
    if (counts[room] !== 1) continue;
    const list = Object.freeze(adj[room].slice());
    doors[room] = list;
    seen.add(room);
    for (const neighbor of list) seen.add(neighbor);
  }
  return Object.freeze({trace: Object.freeze(trace.slice()), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}
function modelPairs(model) {
  return model.visited.flatMap(v => model.frontier.map(u => [v, u, model.groups.get(v) === model.groups.get(u)]));
}
function scorePairs(pairs, truth) {
  let correct = 0, positive = 0;
  for (const [v, u, prediction] of pairs) {
    const actual = truth[v] === truth[u];
    positive += Number(actual);
    correct += Number(actual === prediction);
  }
  return {pairs: pairs.length, positive, correct, accuracy: pairs.length ? correct / pairs.length : null,
    degenerate: positive === 0 || positive === pairs.length};
}
function shuffleRooms(seed) {
  const ids = Array.from({length: 48}, (_, i) => i);
  const rng = mulberry32(seed);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
function sdOf(values) {
  if (values.length < 2) return 0;
  const m = mean(values);
  return Math.sqrt(values.reduce((s, x) => s + (x - m) ** 2, 0) / (values.length - 1));
}
const winsOf = diffs => diffs.filter(x => x > 0).length;
const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'Primary graph hash mismatch');
const truth = graph.clusterIds;
const policies = [['nav', 1], ['nb', 2], ['rand', 3]];
const seeds = Array.from({length: 40}, (_, i) => 601 + i);
const TSTAR = 48;
// Traces/evidence once per seed x policy (builder-independent).
const caseData = policies.map(() => []); // [armIdx][seedIdx] -> {trace48, e1, visitedSet, frontierSet, traceHash, distinct}
const commonBySeed = [];
seeds.forEach((seed) => {
  const perArm = policies.map(([policy, salt], armIdx) => {
    const trace48 = runArm(seed, graph.adj, policy, salt, startNode(seed), TSTAR);
    const e1 = evidence(trace48, graph.adj);
    const visitedSet = new Set(trace48);
    const frontierSet = new Set(e1.order.filter(r => !visitedSet.has(r)));
    const rec = {trace48, e1, visitedSet, frontierSet,
      traceHash: djb2(JSON.stringify(trace48)), distinct: visitedSet.size};
    caseData[armIdx].push(rec);
    return rec;
  });
  const inter = (sets) => {
    let out = new Set(sets[0]);
    for (const s of sets.slice(1)) out = new Set([...out].filter(x => s.has(x)));
    return out;
  };
  const vStarSet = inter(perArm.map(c => c.visitedSet));
  const fStarSet = inter(perArm.map(c => c.frontierSet));
  const vStar = perArm[0].e1.order.filter(r => vStarSet.has(r));
  const fStar = perArm[0].e1.order.filter(r => fStarSet.has(r));
  commonBySeed.push({vStar, fStar});
});
const builders = {B0: buildModelFor('B0'), B1: buildModelFor('B1'), B2: buildModelFor('B2')};
const GRID = [
  {id: 'B0P0', builder: 'B0', probing: 'P0'},
  {id: 'B0P1', builder: 'B0', probing: 'P1'},
  {id: 'B1P0', builder: 'B1', probing: 'P0'},
  {id: 'B1P1', builder: 'B1', probing: 'P1'},
  {id: 'B2P0', builder: 'B2', probing: 'P0'},
  {id: 'B2P1', builder: 'B2', probing: 'P1'}
];
// Models per builder x arm x seed.
const models = {};
for (const bname of ['B0', 'B1', 'B2']) {
  models[bname] = policies.map(([policy], armIdx) =>
    seeds.map((seed, i) => builders[bname](caseData[armIdx][i].e1)));
}
function probePairs(cfg, armIdx, seedIdx) {
  const model = models[cfg.builder][armIdx][seedIdx];
  if (cfg.probing === 'P0') return modelPairs(model);
  const {vStar, fStar} = commonBySeed[seedIdx];
  return vStar.flatMap(v => fStar.map(u => [v, u, model.groups.get(v) === model.groups.get(u)]));
}
const RIG_REPS = 99;
const configResults = GRID.map((cfg) => {
  const perSeed = seeds.map((seed, i) => {
    const scores = policies.map(([policy], armIdx) => {
      const pairs = probePairs(cfg, armIdx, i);
      return scorePairs(pairs, truth);
    });
    const bad = (s) => s.accuracy === null || s.degenerate;
    const dNN = (bad(scores[0]) || bad(scores[1])) ? 0 : scores[0].accuracy - scores[1].accuracy;
    // Rig R1: nb real vs permuted-assignment mean (99 reps) on same probe pairs.
    const nbModel = models[cfg.builder][1][i];
    const donorLabel = new Array(48).fill(-1);
    for (const [room, label] of nbModel.groups) donorLabel[room] = label;
    const rigPairs = probePairs(cfg, 1, i).map(([v, u]) => [v, u]);
    let permSum = 0, permUsed = 0;
    for (let b = 0; b < RIG_REPS; b++) {
      const perm = shuffleRooms(940000 + b * 1009 + i * 13 + 1);
      const inv = new Array(48);
      for (let old = 0; old < 48; old++) inv[perm[old]] = old;
      let correct = 0, supported = 0;
      for (const [v, u] of rigPairs) {
        const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
        if (lv < 0 || lu < 0) continue;
        supported++;
        correct += Number((lv === lu) === (truth[v] === truth[u]));
      }
      if (supported > 0) { permSum += correct / supported; permUsed++; }
    }
    const nbPermMean = permUsed ? permSum / permUsed : null;
    const dRig = (bad(scores[1]) || nbPermMean === null) ? 0 : scores[1].accuracy - nbPermMean;
    return {
      seed,
      accNav: scores[0].accuracy, accNb: scores[1].accuracy, accRand: scores[2].accuracy,
      pairsNav: scores[0].pairs, pairsNb: scores[1].pairs, pairsRand: scores[2].pairs,
      degenerateNav: scores[0].degenerate, degenerateNb: scores[1].degenerate, degenerateRand: scores[2].degenerate,
      dNN, nbPermMean, dRig
    };
  });
  const dNNs = perSeed.map(r => r.dNN);
  const dRigs = perSeed.map(r => r.dRig);
  const degenerateNN = perSeed.filter(r => r.degenerateNav || r.degenerateNb || r.accNav === null || r.accNb === null).length;
  const degenerateRig = perSeed.filter(r => r.degenerateNb || r.accNb === null || r.nbPermMean === null).length;
  const winsNN = winsOf(dNNs), winsRig = winsOf(dRigs);
  const meanNN = mean(dNNs), meanRig = mean(dRigs);
  return {
    id: cfg.id, builder: cfg.builder, probing: cfg.probing,
    armAccuracyMeans: {
      nav: mean(perSeed.map(r => r.accNav).filter(x => x !== null)),
      nb: mean(perSeed.map(r => r.accNb).filter(x => x !== null)),
      rand: mean(perSeed.map(r => r.accRand).filter(x => x !== null))
    },
    meanPairs: {
      nav: mean(perSeed.map(r => r.pairsNav)), nb: mean(perSeed.map(r => r.pairsNb)), rand: mean(perSeed.map(r => r.pairsRand))
    },
    winsNN, meanNN, sdNN: sdOf(dNNs), dzNN: sdOf(dNNs) ? meanNN / sdOf(dNNs) : null,
    winsRig, meanRig, sdRig: sdOf(dRigs), dzRig: sdOf(dRigs) ? meanRig / sdOf(dRigs) : null,
    degenerateNN, degenerateRig,
    eligible: degenerateNN === 0 && degenerateRig === 0,
    score: Math.min(winsNN, winsRig),
    perSeed
  };
});
const ranked = configResults.filter(c => c.eligible).sort((x, y) =>
  (y.score - x.score) || (y.meanNN - x.meanNN) || (y.meanRig - x.meanRig) ||
  (GRID.findIndex(g => g.id === x.id) - GRID.findIndex(g => g.id === y.id)));
const selected = ranked.length ? ranked[0] : null;
const POTENCY_BAR = 34;
let stop = false, stopReason = null;
if (!selected) { stop = true; stopReason = 'no eligible config (degenerate seeds present in every config)'; }
else if (selected.winsNN < POTENCY_BAR || selected.winsRig < POTENCY_BAR) {
  stop = true;
  stopReason = 'potency stop-gate: selected ' + selected.id + ' winsNN=' + selected.winsNN +
    ' winsRig=' + selected.winsRig + ' < 34/40';
}
// Donor control (E3-adapted) for the selected config only; reported, bands set in v0.4 draft.
let donorControlSelected = null;
if (!stop && selected) {
  const cfg = GRID.find(g => g.id === selected.id);
  const REPS = 999;
  const armsOut = {};
  policies.forEach(([policy], armIdx) => {
    const seedControls = [];
    const supportFractions = [];
    seeds.forEach((seed, i) => {
      const donor = models[cfg.builder][armIdx][(i + 1) % seeds.length];
      const donorLabel = new Array(48).fill(-1);
      for (const [room, label] of donor.groups) donorLabel[room] = label;
      const recipientPairs = probePairs(cfg, armIdx, i).map(([v, u]) => [v, u]);
      let sum = 0, used = 0, supportedTotal = 0;
      for (let rep = 0; rep < REPS; rep++) {
        const perm = shuffleRooms(930000 + rep * 1009 + i * 13 + armIdx);
        const inv = new Array(48);
        for (let old = 0; old < 48; old++) inv[perm[old]] = old;
        let correct = 0, supported = 0;
        for (const [v, u] of recipientPairs) {
          const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
          if (lv < 0 || lu < 0) continue;
          supported++;
          correct += Number((lv === lu) === (truth[v] === truth[u]));
        }
        supportedTotal += supported;
        if (supported > 0) { sum += correct / supported; used++; }
      }
      seedControls.push(used ? sum / used : null);
      supportFractions.push(used && recipientPairs.length ? supportedTotal / (used * recipientPairs.length) : 0);
    });
    const values = seedControls.filter(x => x !== null);
    armsOut[policy] = {armControl: values.length ? mean(values) : null, definedSeeds: values.length,
      seedControls, supportFractionMean: mean(supportFractions)};
  });
  donorControlSelected = {configId: selected.id, replicates: REPS, arms: armsOut};
}
const ledger = {
  scope: 'Stage 1.5 v0.4A Stage-A calibration sweep (seeds 601-640 only; selection-rule draft, no confirmatory claim).',
  draft: 'stage1.5-mini-prereg-v0.4A-DRAFT.md',
  seeds, adjHash: hash, sourceHash: djb2(source), tstar: TSTAR,
  traces: seeds.map((seed, i) => ({
    seed,
    arms: Object.fromEntries(policies.map(([policy], armIdx) => [policy, {
      traceHash: caseData[armIdx][i].traceHash, distinct: caseData[armIdx][i].distinct
    }])),
    commonProbe: {vStar: commonBySeed[i].vStar.length, fStar: commonBySeed[i].fStar.length,
      pairs: commonBySeed[i].vStar.length * commonBySeed[i].fStar.length}
  })),
  grid: GRID.map(g => g.id),
  configs: configResults,
  selection: {
    potencyBar: POTENCY_BAR,
    rankedEligible: ranked.map(c => c.id),
    selectedConfigId: stop ? null : selected.id,
    selectedWinsNN: selected ? selected.winsNN : null,
    selectedWinsRig: selected ? selected.winsRig : null,
    stop, stopReason
  },
  donorControlSelected,
  rigReps: RIG_REPS
};
const canonical = djb2(JSON.stringify(ledger));
ledger.canonicalHash = canonical;
return ledger;
