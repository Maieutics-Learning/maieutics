// Stage 1.5 v0.3 pre-countersign calibration amendment only.
// Run as an async body with workspace fs; returns the ledger object (caller writes JSON).
// Seeds 401-420 only. No wave seeds (7-26) are scored. No H1 inter-arm verdict is computed.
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
const {buildGraph, buildTwin, runArm, startNode, mulberry32, djb2, choiceIndex} = new Function(
  'const N=48, PER_CLUSTER=16, P_IN=.22, P_OUT=.022, MASTER_BASE=20261214, TWIN_SEED=20261216;\n' +
  section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2,choiceIndex};'
)();
const buildGraph2 = new Function(
  'const N=48, PER_CLUSTER=16, P_IN=.22, P_OUT=.022, MASTER_BASE=20261215, TWIN_SEED=20261216;\n' +
  section('mulberry32', 'comb2') + '\nreturn buildGraph;'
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
function permutations() {
  return [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
}
function surprise(model, e, truth) {
  const groups = [...new Set(model.visited.map(v => model.groups.get(v)))];
  if (groups.length > 3) return {unmapped: true, room: null, origin: null, doors: 0};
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
  return {room, origin, doors, unmapped: false};
}
function accuracyOn(pairs, predOf, truth) {
  if (!pairs.length) return null;
  let correct = 0;
  for (const [v, u] of pairs) correct += Number((truth[v] === truth[u]) === predOf(v, u));
  return correct / pairs.length;
}
function continuePolicy(traceIn, adj, arm, seed, salt, moves) {
  const trace = traceIn.slice();
  const counts = new Array(48).fill(0);
  for (const node of trace) counts[node]++;
  const disc = new Array(48).fill(-1);
  let dc = 0;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    for (const nb of adj[node]) if (disc[nb] < 0) disc[nb] = dc++;
  }
  for (const node of trace) discover(node);
  let cur = trace[trace.length - 1];
  let prev = trace.length > 1 ? trace[trace.length - 2] : -1;
  for (let m = 0; m < moves; m++) {
    const step = trace.length - 1;
    const nbrs = adj[cur];
    let next;
    if (arm === 'nav') {
      let mn = Infinity;
      for (const x of nbrs) if (counts[x] < mn) mn = counts[x];
      const tied = nbrs.filter(x => counts[x] === mn);
      tied.sort((a, b) => disc[a] - disc[b]);
      next = tied[choiceIndex(seed, step, salt, tied.length)];
    } else if (arm === 'nb') {
      let cands = prev < 0 ? nbrs.slice() : nbrs.filter(x => x !== prev);
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    trace.push(next);
    counts[next]++;
    prev = cur;
    cur = next;
    discover(cur);
  }
  return trace;
}
function accessPath(e1, trace, target) {
  const visitedSet = new Set(trace);
  const orderIndex = new Map(e1.order.map((room, i) => [room, i]));
  const byDiscovery = (a, b) => orderIndex.get(a) - orderIndex.get(b);
  const targets = Object.keys(e1.doors).map(Number).filter(v => e1.doors[v].includes(target)).sort(byDiscovery);
  assert(targets.length > 0, 'Surprise room has no visited neighbour');
  const start = trace[trace.length - 1];
  const parent = new Map([[start, null]]);
  const queue = [start];
  for (let qi = 0; qi < queue.length; qi++) {
    const node = queue[qi];
    const nbrs = (e1.doors[node] || []).filter(x => visitedSet.has(x)).sort(byDiscovery);
    for (const nb of nbrs) {
      if (!parent.has(nb)) { parent.set(nb, node); queue.push(nb); }
    }
  }
  function dist(node) { let d = 0, x = node; while (parent.get(x) != null) { x = parent.get(x); d++; } return d; }
  let bestTarget = null, bestDist = Infinity;
  for (const t of targets) {
    assert(parent.has(t), 'Surprise neighbour unreachable in known graph');
    const d = dist(t);
    if (d < bestDist) { bestDist = d; bestTarget = t; }
  }
  const path = [];
  for (let x = bestTarget; x !== start; x = parent.get(x)) path.push(x);
  path.reverse();
  return {path, origin: bestTarget, targets};
}
function computeH2(trace48, e1, model1, pairs1, event, adj, truth, arm, seed, salt) {
  if (event.room == null) {
    return {hasSurprise: false, room: null, accessPath: [], accessOrigin: null, accessMoves: 0,
      affectedPairs: 0, unaffectedPairs: 0, targetedDiff: 0, unaffectedLoss: 0, emptyUnaffected: false,
      totalMoves: trace48.length - 1};
  }
  const cstar = truth[event.room];
  const affected = pairs1.filter(([v, u]) => truth[v] === cstar || truth[u] === cstar);
  const unaffected = pairs1.filter(([v, u]) => truth[v] !== cstar && truth[u] !== cstar);
  const acc = accessPath(e1, trace48, event.room);
  for (let i = 0; i < acc.path.length; i++) {
    const from = i === 0 ? trace48[trace48.length - 1] : acc.path[i - 1];
    assert(adj[from].includes(acc.path[i]), 'Access path uses unknown edge');
  }
  assert(adj[acc.origin].includes(event.room), 'Forced entry edge not observed');
  const traceAfter = trace48.concat(acc.path, [event.room]);
  const traceFull = continuePolicy(traceAfter, adj, arm, seed, salt, 24);
  const e2 = evidence(traceFull, adj);
  const model2 = buildModel(e2);
  const frozenPred = (v, u) => model1.groups.get(v) === model1.groups.get(u);
  const updatedPred = (v, u) => {
    assert(model2.groups.has(v) && model2.groups.has(u), 'Refit lost original probe room');
    return model2.groups.get(v) === model2.groups.get(u);
  };
  const targetedDiff = accuracyOn(affected, updatedPred, truth) - accuracyOn(affected, frozenPred, truth);
  const unaffectedLoss = unaffected.length
    ? accuracyOn(unaffected, frozenPred, truth) - accuracyOn(unaffected, updatedPred, truth) : 0;
  return {hasSurprise: true, room: event.room, accessPath: acc.path, accessOrigin: acc.origin,
    accessMoves: acc.path.length, affectedPairs: affected.length, unaffectedPairs: unaffected.length,
    targetedDiff, unaffectedLoss, emptyUnaffected: unaffected.length === 0,
    totalMoves: traceFull.length - 1};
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
const graph2 = buildGraph2();
const hash2 = djb2(JSON.stringify(graph2.adj));
const twin = buildTwin(graph);
const policies = [['nav', 1], ['nb', 2], ['rand', 3]];
const seeds = Array.from({length: 20}, (_, i) => 401 + i);
const casesByArm = policies.map(() => []);
let twinNavH2Verified = true;
let e1Empty = 0, e1Degenerate = 0;
seeds.forEach((seed, seedIdx) => {
  policies.forEach(([policy, salt], armIdx) => {
    const trace48 = runArm(seed, graph.adj, policy, salt, startNode(seed), 48);
    const e1 = evidence(trace48, graph.adj);
    const model1 = buildModel(e1);
    const pairs1 = modelPairs(model1);
    const e1score = scorePairs(pairs1, graph.clusterIds);
    if (!e1score.pairs) e1Empty++;
    if (e1score.degenerate) e1Degenerate++;
    const event = surprise(model1, e1, graph.clusterIds);
    const h2 = computeH2(trace48, e1, model1, pairs1, event, graph.adj, graph.clusterIds, policy, seed, salt);
    casesByArm[armIdx].push({seed, policy, e1score, pairs1, model1, event, h2});
    if (policy === 'nav') {
      const trace48t = runArm(seed, twin.adj, policy, salt, twin.perm[startNode(seed)], 48);
      assert(JSON.stringify(trace48.map(v => twin.perm[v])) === JSON.stringify(trace48t), 'Twin traversal mismatch');
      const e1t = evidence(trace48t, twin.adj);
      const model1t = buildModel(e1t);
      const eventt = surprise(model1t, e1t, twin.clusterIds);
      assert((event.room == null) === (eventt.room == null), 'Twin surprise presence mismatch');
      if (event.room != null) assert(twin.perm[event.room] === eventt.room, 'Twin surprise room mismatch');
      const h2t = computeH2(trace48t, e1t, model1t, modelPairs(model1t), eventt, twin.adj, twin.clusterIds, policy, seed, salt);
      const mappedPath = h2.accessPath.map(v => twin.perm[v]);
      if (JSON.stringify(mappedPath) !== JSON.stringify(h2t.accessPath) ||
          h2.targetedDiff !== h2t.targetedDiff || h2.unaffectedLoss !== h2t.unaffectedLoss ||
          h2.affectedPairs !== h2t.affectedPairs || h2.unaffectedPairs !== h2t.unaffectedPairs) {
        twinNavH2Verified = false;
      }
    }
  });
});
// Correspondence-destroying donor control, per arm over 20 calibration seeds.
const REPS = 999;
const controlArms = {};
policies.forEach(([policy], armIdx) => {
  const seedControls = [];
  seeds.forEach((seed, i) => {
    const recipient = casesByArm[armIdx][i];
    const donor = casesByArm[armIdx][(i + 1) % seeds.length];
    const donorLabel = new Array(48).fill(-1);
    for (const [room, label] of donor.model1.groups) donorLabel[room] = label;
    let sum = 0, used = 0;
    for (let rep = 0; rep < REPS; rep++) {
      const perm = shuffleRooms(930000 + rep * 1009 + i * 13 + armIdx);
      const inv = new Array(48);
      for (let old = 0; old < 48; old++) inv[perm[old]] = old;
      let correct = 0, supported = 0;
      for (const [v, u] of recipient.pairs1) {
        const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
        if (lv < 0 || lu < 0) continue;
        supported++;
        correct += Number((lv === lu) === (graph.clusterIds[v] === graph.clusterIds[u]));
      }
      if (supported > 0) { sum += correct / supported; used++; }
    }
    seedControls.push(used ? sum / used : null);
  });
  const values = seedControls.filter(x => x !== null);
  const bootRng = mulberry32(20491201 + armIdx);
  const bootMeans = Array.from({length: 9999}, () => mean(Array.from({length: 20},
    () => values[Math.floor(bootRng() * values.length)])));
  controlArms[policy] = {armControl: mean(values), band95: [quantile(bootMeans, .025), quantile(bootMeans, .975)],
    seedControls, definedSeeds: values.length, bootstrapReplicates: bootMeans.length};
});
// H2 calibration summaries and nav (primary) noninferiority margin.
const h2ByArm = {};
policies.forEach(([policy], armIdx) => {
  const rows = casesByArm[armIdx].map(c => ({
    seed: c.seed, hasSurprise: c.h2.hasSurprise, room: c.h2.room, accessMoves: c.h2.accessMoves,
    accessOrigin: c.h2.accessOrigin, affectedPairs: c.h2.affectedPairs, unaffectedPairs: c.h2.unaffectedPairs,
    targetedDiff: c.h2.targetedDiff, unaffectedLoss: c.h2.unaffectedLoss,
    emptyUnaffected: c.h2.emptyUnaffected, totalMoves: c.h2.totalMoves
  }));
  const losses = rows.map(r => r.unaffectedLoss);
  const bootRng = mulberry32(20491201 + 999 + armIdx);
  const bootMeans = Array.from({length: 9999}, () => mean(Array.from({length: 20},
    () => losses[Math.floor(bootRng() * losses.length)])));
  h2ByArm[policy] = {rows, meanTargetedDiff: mean(rows.map(r => r.targetedDiff)), meanUnaffectedLoss: mean(losses),
    margin95: Math.max(0, quantile(bootMeans, .95)),
    noSurprise: rows.filter(r => !r.hasSurprise).length,
    emptyUnaffected: rows.filter(r => r.hasSurprise && r.emptyUnaffected).length,
    accessMoves: {min: Math.min(...rows.map(r => r.accessMoves)), max: Math.max(...rows.map(r => r.accessMoves)),
      mean: mean(rows.map(r => r.accessMoves))}};
});
const ledger = {
  scope: 'Stage 1.5 v0.3 pre-countersign calibration amendment only; seeds 401-420; no wave scores',
  seeds, adjHash: hash, sourceHash: djb2(source), twinNavH2Verified,
  secondGraph: {masterBase: 20261215, masterSeedUsed: graph2.masterSeedUsed, attempts: graph2.attempts,
    adjHash: hash2, edges: graph2.edges, degMean: graph2.degMean, degMin: graph2.degMin, degMax: graph2.degMax},
  e1: {cases: 60, emptyCases: e1Empty, degenerateCases: e1Degenerate},
  control: {
    replicates: REPS,
    pairing: 'same arm, next calibration seed cyclically; recipient visited-by-frontier pairs; donor assignment keys permuted uniformly; supported pairs only',
    permRng: 'mulberry32(930000 + 1009*rep + 13*recipientIndex + armIndex)',
    arms: controlArms
  },
  h2Calibration: {
    primaryArm: 'nav', bootstrapReplicates: 9999,
    marginRule: 'max(0, one-sided 95th percentile of bootstrap mean unaffected loss over 20 seeds)',
    marginMeanLoss: h2ByArm.nav.margin95, byArm: h2ByArm
  }
};
const canonical = djb2(JSON.stringify(ledger));
ledger.canonicalHash = canonical;
return ledger;
