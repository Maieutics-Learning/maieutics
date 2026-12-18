// Stage 1.5 v0.2 calibration only. Run as an async body with workspace fs.
// Stage 1's traversal and D2 are loaded verbatim. The builder has only a sparse evidence argument.
const folder = 'src/evidence/stage1/';
const source = await fs.readTextFile(folder + 'stage1-driver-v4.0.js');
function section(first, next) {
  const from = source.indexOf('  function ' + first + '(');
  const to = source.indexOf('  function ' + next + '(', from + 1);
  if (from < 0 || to <= from) throw Error('Missing Stage 1 source section');
  return source.slice(from, to);
}
const spectral = section('jacobiEigen', 'pairedPermP');
const buildModel = new Function('"use strict";\n' + spectral + `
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
  const labels = spectralLabels(adjacency, order);
  const visited = order.filter(room => entered.has(room));
  const frontier = order.filter(room => !entered.has(room));
  const groups = new Map(visited.map(room => [room, labels[order.indexOf(room)]]));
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
const {buildGraph, buildTwin, runArm, startNode, mulberry32, djb2} = new Function(
  'const N=48, PER_CLUSTER=16, P_IN=.22, P_OUT=.022, MASTER_BASE=20261214, TWIN_SEED=20261216;\n' +
  section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2};'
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
  return Object.freeze({trace: Object.freeze(trace), counts: Object.freeze(counts),
    order: Object.freeze([...seen]), doors: Object.freeze(doors)});
}
function modelPairs(model) {
  return model.visited.flatMap(v => model.frontier.map(u => [v, u, model.groups.get(v) === model.groups.get(u)]));
}
function score(pairs, truth, map = room => room) {
  let correct = 0, positive = 0;
  for (const [v, u, prediction] of pairs) {
    const actual = truth[map(v)] === truth[map(u)];
    positive += Number(actual);
    correct += Number(actual === prediction);
  }
  return {pairs: pairs.length, positive, correct, accuracy: pairs.length ? correct / pairs.length : null,
    degenerate: positive === 0 || positive === pairs.length};
}
function permutations() {
  return [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
}
function surprise(model, e, truth) {
  const groups = [...new Set(model.visited.map(v => model.groups.get(v)))];
  if (groups.length > 3) return {unmapped: true};
  let aligned, best = -1;
  for (const perm of permutations()) {
    const agreement = model.visited.filter(v => perm[groups.indexOf(model.groups.get(v))] === truth[v]).length;
    if (agreement > best) { best = agreement; aligned = perm; }
  }
  let room = null, origin = null, doors = 0;
  for (const candidate of model.frontier) {
    if (aligned[groups.indexOf(model.groups.get(candidate))] === truth[candidate]) continue;
    const neighbors = model.visited.filter(v => e.doors[v].includes(candidate));
    if (neighbors.length > doors) [room, origin, doors] = [candidate, neighbors[0], neighbors.length];
  }
  return {room, origin, doors};
}
function getUnchanged(pairs, truth, cluster) {
  return pairs.filter(([v, u]) => truth[v] !== cluster && truth[u] !== cluster);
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
const quantile = (values, q) => [...values].sort((a, b) => a - b)[Math.max(0, Math.ceil(q * values.length) - 1)];
const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'Stage 1 graph hash mismatch');
const twin = buildTwin(graph);
const policies = [['nav', 1], ['nb', 2], ['rand', 3]];
const seeds = Array.from({length: 20}, (_, i) => 401 + i);
const transform = JSON.stringify;
const cohorts = seeds.map(seed => {
  const cases = policies.map(([policy, salt]) => {
    const trace = runArm(seed, graph.adj, policy, salt, startNode(seed), 73);
    const traceTwin = runArm(seed, twin.adj, policy, salt, twin.perm[startNode(seed)], 73);
    assert(transform(trace.map(v => twin.perm[v])) === transform(traceTwin), 'Twin traversal mismatch');
    const initial = evidence(trace.slice(0, 49), graph.adj);
    const initialTwin = evidence(traceTwin.slice(0, 49), twin.adj);
    const current = buildModel(initial);
    const currentTwin = buildModel(initialTwin);
    const pairs = modelPairs(current);
    assert(transform(pairs.map(([v, u, pred]) => [twin.perm[v], twin.perm[u], pred])) ===
      transform(modelPairs(currentTwin)), 'Twin prediction mismatch');
    const e1 = score(pairs, graph.clusterIds);
    const event = surprise(current, initial, graph.clusterIds);
    const eventTwin = surprise(currentTwin, initialTwin, twin.clusterIds);
    assert(event.unmapped === eventTwin.unmapped && event.doors === eventTwin.doors &&
      (event.room == null ? eventTwin.room == null : twin.perm[event.room] === eventTwin.room &&
      twin.perm[event.origin] === eventTwin.origin), 'Twin surprise mismatch');
    const targetCluster = event.room != null ? graph.clusterIds[event.room] : null;
    const nUnaffected = targetCluster === null ? 0 : getUnchanged(pairs, graph.clusterIds, targetCluster).length;
    const pseudoRoom = current.frontier.find(u => initial.doors && current.visited.some(v => initial.doors[v].includes(u)));
    const reference = pseudoRoom === undefined ? [] : getUnchanged(pairs, graph.clusterIds, graph.clusterIds[pseudoRoom]);
    const laterEvidence = evidence(trace, graph.adj);
    const later = buildModel(laterEvidence);
    const laterTwin = buildModel(evidence(traceTwin, twin.adj));
    const laterPairs = reference.map(([v, u]) => {
      assert(later.groups.has(v) && later.groups.has(u), 'Continuation lost observed room');
      const pred = later.groups.get(v) === later.groups.get(u);
      assert(pred === (laterTwin.groups.get(twin.perm[v]) === laterTwin.groups.get(twin.perm[u])), 'Twin refit mismatch');
      return [v, u, pred];
    });
    const frozen = score(reference, graph.clusterIds);
    const refit = score(laterPairs, graph.clusterIds);
    return {pairs, summary: {e1, surprise: event, affected: event.room == null ? 0 : pairs.length - nUnaffected,
      unaffected: nUnaffected, referencePairs: reference.length, frozen, refit,
      referenceLoss: reference.length ? frozen.accuracy - refit.accuracy : null}, trace, initial, laterEvidence};
  });
  // Cases are ordered by an independent deterministic shuffle. Policy identities are discarded here.
  const order = shuffleRooms(61500 + seed).filter(i => i < cases.length);
  return {seed, cases: order.map(i => cases[i])};
});
const rounds = 999;
const nullMeans = [];
for (let rep = 0; rep < rounds; rep++) {
  const scores = [];
  for (let recipient = 0; recipient < seeds.length; recipient++) {
    const donor = cohorts[(recipient + 1 + rep % (seeds.length - 1)) % seeds.length];
    for (let slot = 0; slot < donor.cases.length; slot++) {
      const permutation = shuffleRooms(930000 + rep * 1009 + recipient * 13 + slot);
      const result = score(donor.cases[slot].pairs, graph.clusterIds, v => permutation[v]);
      if (result.accuracy !== null) scores.push(result.accuracy);
    }
  }
  nullMeans.push(mean(scores));
}
const naturalLossBySeed = cohorts.map(({cases}) => mean(cases.map(item => item.summary.referenceLoss).filter(x => x !== null)));
const validLosses = naturalLossBySeed.filter(x => x !== null);
assert(validLosses.length > 0, 'No reference observations for non-degradation band');
const bootRng = mulberry32(20491201);
const bootstrapLosses = Array.from({length: 9999}, () => mean(Array.from({length: seeds.length},
  () => validLosses[Math.floor(bootRng() * validLosses.length)])));
const summaries = cohorts.flatMap(({cases}) => cases.map(item => item.summary));
const sameGraphDonorMean = mean(summaries.map(item => item.e1.accuracy).filter(x => x !== null));
const nullExpectedMean = mean(cohorts.flatMap(({cases}) => cases.filter(item => item.pairs.length).map(item => {
  const predictedSame = mean(item.pairs.map(pair => Number(pair[2])));
  return predictedSame * (15 / 47) + (1 - predictedSame) * (32 / 47);
})));
const ledger = {scope: 'Stage 1.5 v0.2 pre-countersign calibration only', seeds, adjHash: hash,
  sourceHash: djb2(source), twinVerified: true, cases: summaries.length,
  e1: {degenerateCases: summaries.filter(item => item.e1.degenerate).length,
    seedsWithDegeneracy: cohorts.filter(({cases}) => cases.some(item => item.summary.e1.degenerate)).length,
    emptyCases: summaries.filter(item => !item.e1.pairs).length},
  e2Feasibility: {noMispredictedFrontier: summaries.filter(item => item.surprise.room === null).length,
    unmapped: summaries.filter(item => item.surprise.unmapped).length,
    surpriseButEmptyUnaffected: summaries.filter(item => item.surprise.room != null && !item.unaffected).length,
    referenceCases: summaries.filter(item => item.referencePairs).length},
  shuffled: {replicates: rounds, band95: [quantile(nullMeans, .025), quantile(nullMeans, .975)],
    mean: mean(nullMeans), analyticMean: nullExpectedMean, sameGraphDonorMean, nullMeans},
  nonDegradation: {bootstrapReplicates: bootstrapLosses.length, validSeeds: validLosses.length,
    meanReferenceLoss: mean(validLosses), proposedMeanLossMargin: Math.max(0, quantile(bootstrapLosses, .95)),
    naturalLossBySeed, bootstrapLosses},
  rows: cohorts.map(({seed, cases}) => ({seed, cases: cases.map(({summary}) => summary)})),
  trace401: cohorts[0].cases.map(({trace, initial, laterEvidence}) => ({trace, initial, laterEvidence}))};
ledger.canonicalHash = djb2(transform(ledger));
return ledger;
