// Stage 1.5 wave driver v0.3 (COUNTERSIGNED 2026-12-17; see stage1.5-v03-countersign.md).
// Bound to: stage1.5-mini-prereg-v0.3-DRAFT.md + stage1.5-v03-battery-adjudication.md
// + stage1.5-v03-formal-battery-adjudication.md. Frozen Stage 1 graph/traversal/D2
// helpers are extracted verbatim from stage1-driver-v4.0.js (sourceHash logged).
// Run as an async function body with workspace fs; returns the ledger object.
// The caller runs it twice and accepts only bit-identical JSON (canonicalHash).
// Parse-check without running: construct the AsyncFunction from this text only.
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
function ariLabels(labelsA, labelsB) {
  const n = labelsA.length;
  if (n < 2) return 1;
  const ca = new Map(), cb = new Map(), cab = new Map();
  const bump = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  for (let i = 0; i < n; i++) {
    bump(ca, labelsA[i]); bump(cb, labelsB[i]); bump(cab, labelsA[i] + '|' + labelsB[i]);
  }
  const comb2 = x => x * (x - 1) / 2;
  let sumComb = 0; for (const v of cab.values()) sumComb += comb2(v);
  let sa = 0; for (const v of ca.values()) sa += comb2(v);
  let sb = 0; for (const v of cb.values()) sb += comb2(v);
  const total = comb2(n), expected = sa * sb / total;
  const maxIdx = 0.5 * (sa + sb), denom = maxIdx - expected;
  if (denom === 0) return 1;
  return (sumComb - expected) / denom;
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
      totalMoves: trace48.length - 1, traceFull: null};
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
    totalMoves: traceFull.length - 1, traceFull};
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
function exactPermP(diffs) {
  const n = diffs.length;
  const total = 1 << n;
  const obs = diffs.reduce((s, x) => s + x, 0);
  let cnt = 0;
  for (let mask = 0; mask < total; mask++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += ((mask >> i) & 1) ? diffs[i] : -diffs[i];
    if (s >= obs - 1e-12) cnt++;
  }
  return cnt / total;
}
const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
const G2_MARGIN = 0.004838709677419351;
const CONTROL_BANDS = {
  nav: [0.5695735936973664, 0.5878456133201116],
  nb: [0.5639607340834114, 0.5760448995441296],
  rand: [0.5539646399722877, 0.5692006346753661]
};
const EXPECTED_COV = {nav: 0.820833, nb: 0.609375, rand: 0.479167};
const graph = buildGraph();
const hash = djb2(JSON.stringify(graph.adj));
assert(hash === '068a7f88', 'Primary graph hash mismatch');
const graph2 = buildGraph2();
const hash2 = djb2(JSON.stringify(graph2.adj));
assert(hash2 === '473828c6', 'Second graph hash mismatch');
assert(graph2.masterSeedUsed === 20261215 && graph2.attempts === 1, 'Second graph provenance mismatch');
const twin = buildTwin(graph);
const official = JSON.parse(await fs.readTextFile(folder + 'stage1-wave1-v4.json'));
let identityMatched = 0;
for (const row of official.rows) {
  const policy = row.arm.replace('Prime', '');
  const salt = {nav: 1, nb: 2, rand: 3}[policy];
  assert(salt, 'Unknown historical policy');
  const isTwin = row.arm.endsWith('Prime');
  const start = isTwin ? twin.perm[startNode(row.seed)] : startNode(row.seed);
  const trace = runArm(row.seed, isTwin ? twin.adj : graph.adj, policy, salt, start, 48);
  assert(djb2(JSON.stringify(trace)) === row.traceHash, 'Historical identity mismatch ' + row.seed + ' ' + row.arm);
  identityMatched++;
}
const policies = [['nav', 1], ['nb', 2], ['rand', 3]];
const seeds = Array.from({length: 20}, (_, i) => 7 + i);
const casesByArm = policies.map(() => []);
const twinFailures = [];
const coverageByArm = {nav: [], nb: [], rand: []};
seeds.forEach((seed) => {
  policies.forEach(([policy, salt], armIdx) => {
    const trace48 = runArm(seed, graph.adj, policy, salt, startNode(seed), 48);
    coverageByArm[policy].push(new Set(trace48).size / 48);
    const e1 = evidence(trace48, graph.adj);
    const model1 = buildModel(e1);
    const pairs1 = modelPairs(model1);
    const e1score = scorePairs(pairs1, graph.clusterIds);
    const ariAgent = ariLabels(e1.order.map(r => model1.groups.get(r)), e1.order.map(r => graph.clusterIds[r]));
    const event = surprise(model1, e1, graph.clusterIds);
    let h2 = null;
    if (policy === 'nav') {
      h2 = computeH2(trace48, e1, model1, pairs1, event, graph.adj, graph.clusterIds, policy, seed, salt);
    }
    casesByArm[armIdx].push({seed, policy, trace48, e1score, ariAgent, pairs1, model1, event, h2});
    // Twin checks (label invariance).
    const trace48t = runArm(seed, twin.adj, policy, salt, twin.perm[startNode(seed)], 48);
    if (JSON.stringify(trace48.map(v => twin.perm[v])) !== JSON.stringify(trace48t)) {
      twinFailures.push({seed, policy, check: 'traversal'});
      return;
    }
    const e1t = evidence(trace48t, twin.adj);
    const model1t = buildModel(e1t);
    const pairsMapped = pairs1.map(([v, u, p]) => [twin.perm[v], twin.perm[u], p]);
    if (JSON.stringify(pairsMapped) !== JSON.stringify(modelPairs(model1t))) {
      twinFailures.push({seed, policy, check: 'e1-predictions'});
    }
    if (policy === 'nav') {
      const eventt = surprise(model1t, e1t, twin.clusterIds);
      if ((event.room == null) !== (eventt.room == null) ||
          (event.room != null && twin.perm[event.room] !== eventt.room)) {
        twinFailures.push({seed, policy, check: 'surprise'});
      } else if (event.room != null) {
        const h2t = computeH2(trace48t, e1t, model1t, modelPairs(model1t), eventt, twin.adj, twin.clusterIds, policy, seed, salt);
        const mappedPath = h2.accessPath.map(v => twin.perm[v]);
        if (JSON.stringify(mappedPath) !== JSON.stringify(h2t.accessPath) ||
            h2.targetedDiff !== h2t.targetedDiff || h2.unaffectedLoss !== h2t.unaffectedLoss ||
            h2.affectedPairs !== h2t.affectedPairs || h2.unaffectedPairs !== h2t.unaffectedPairs) {
          twinFailures.push({seed, policy, check: 'h2'});
        }
      }
    }
  });
});
const coverageMeans = {};
for (const [policy] of policies) {
  coverageMeans[policy] = Math.round(mean(coverageByArm[policy]) * 1e6) / 1e6;
  assert(coverageMeans[policy] === EXPECTED_COV[policy], 'Coverage identity mismatch ' + policy);
}
// Correspondence-destroying donor control (frozen §5 E3).
const REPS = 999;
const controlArms = {};
policies.forEach(([policy], armIdx) => {
  const seedControls = [];
  const supportFractions = [];
  seeds.forEach((seed, i) => {
    const recipient = casesByArm[armIdx][i];
    const donor = casesByArm[armIdx][(i + 1) % seeds.length];
    const donorLabel = new Array(48).fill(-1);
    for (const [room, label] of donor.model1.groups) donorLabel[room] = label;
    let sum = 0, used = 0, supportedTotal = 0;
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
      supportedTotal += supported;
      if (supported > 0) { sum += correct / supported; used++; }
    }
    seedControls.push(used ? sum / used : null);
    supportFractions.push(used && recipient.pairs1.length ? supportedTotal / (used * recipient.pairs1.length) : 0);
  });
  const values = seedControls.filter(x => x !== null);
  const armControl = values.length ? mean(values) : null;
  const band = CONTROL_BANDS[policy];
  controlArms[policy] = {armControl, band95: band, definedSeeds: values.length, seedControls,
    supportFractionMean: mean(supportFractions),
    inBand: armControl !== null && values.length === 20 && armControl >= band[0] && armControl <= band[1]};
});
// Second graph report-only E1/ARI means.
const secondByArm = {};
policies.forEach(([policy, salt], armIdx) => {
  const accs = [], aris = [];
  seeds.forEach((seed) => {
    const trace48 = runArm(seed, graph2.adj, policy, salt, startNode(seed), 48);
    const e1 = evidence(trace48, graph2.adj);
    const model1 = buildModel(e1);
    const sc = scorePairs(modelPairs(model1), graph2.clusterIds);
    accs.push(sc.accuracy);
    aris.push(ariLabels(e1.order.map(r => model1.groups.get(r)), e1.order.map(r => graph2.clusterIds[r])));
  });
  secondByArm[policy] = {e1AccuracyMean: mean(accs.filter(x => x !== null)), e1Accuracies: accs, ariMean: mean(aris), aris};
});
// H1 / rig paired diffs (degenerate seed => diff 0, predeclared).
function armCase(armIdx, seedIdx) { return casesByArm[armIdx][seedIdx]; }
const diffNavNb = [], diffNbRand = [];
seeds.forEach((seed, i) => {
  const nav = armCase(0, i).e1score, nb = armCase(1, i).e1score, rand = armCase(2, i).e1score;
  diffNavNb.push((nav.degenerate || nb.degenerate || nav.accuracy === null || nb.accuracy === null) ? 0 : nav.accuracy - nb.accuracy);
  diffNbRand.push((nb.degenerate || rand.degenerate || nb.accuracy === null || rand.accuracy === null) ? 0 : nb.accuracy - rand.accuracy);
});
const winsOf = diffs => diffs.filter(x => x > 0).length;
const h1PermP = exactPermP(diffNavNb);
const rigPermP = exactPermP(diffNbRand);
const h1Wins = winsOf(diffNavNb), rigWins = winsOf(diffNbRand);
const h1Gate = h1PermP < 0.01 && h1Wins >= 16;
const rigGate = rigPermP < 0.01 && rigWins >= 16;
const controlPass = policies.every(([policy]) => controlArms[policy].inBand);
const twinVoid = twinFailures.length > 0;
const rigPass = rigGate && controlPass && !twinVoid;
// H2 (nav only).
const navRows = casesByArm[0].map(c => c.h2);
const eligibleIdx = navRows.map((h, i) => h && h.hasSurprise ? i : -1).filter(i => i >= 0);
const eligibleDiffs = eligibleIdx.map(i => navRows[i].targetedDiff);
const g1PermP = eligibleDiffs.length ? exactPermP(eligibleDiffs) : null;
const g1Wins = winsOf(eligibleDiffs);
const losses = navRows.map(h => h ? h.unaffectedLoss : 0);
const meanLoss = mean(losses);
const g1Pass = eligibleIdx.length >= 10 && g1PermP !== null && g1PermP < 0.01 &&
  g1Wins >= Math.ceil(4 * eligibleIdx.length / 5);
const g2Pass = meanLoss <= G2_MARGIN;
let h1Verdict, h2Verdict;
if (twinVoid) { h1Verdict = 'VOID'; h2Verdict = 'VOID'; }
else if (!rigPass) { h1Verdict = 'VALIDITY FAIL'; h2Verdict = 'VOID (E1 rig fail; report-only)'; }
else {
  h1Verdict = h1Gate ? 'PASS' : 'FAIL';
  h2Verdict = (g1Pass && g2Pass) ? 'PASS' : 'FAIL';
}
const ledger = {
  scope: 'Stage 1.5 v0.3 wave (countersigned; battery adjudicated 0 changes). Two invocations must be bit-identical.',
  draft: 'stage1.5-mini-prereg-v0.3-DRAFT.md',
  countersign: 'stage1.5-v03-countersign.md',
  seeds, adjHash: hash, sourceHash: djb2(source),
  secondGraph: {masterBase: 20261215, masterSeedUsed: graph2.masterSeedUsed, attempts: graph2.attempts,
    adjHash: hash2, edges: graph2.edges, degMean: graph2.degMean, degMin: graph2.degMin, degMax: graph2.degMax,
    reportOnly: true, byArm: secondByArm},
  identity: {historicalRows: official.rows.length, matched: identityMatched, coverageMeans},
  twin: {verified: !twinVoid, failures: twinFailures},
  e1: {
    means: Object.fromEntries(policies.map(([policy], ai) => [policy, {
      accuracyMean: mean(casesByArm[ai].map(c => c.e1score.accuracy).filter(x => x !== null)),
      ariMean: mean(casesByArm[ai].map(c => c.ariAgent)),
      degenerateSeeds: casesByArm[ai].filter(c => c.e1score.degenerate).length
    }])),
    rows: seeds.map((seed, i) => ({
      seed,
      arms: Object.fromEntries(policies.map(([policy], ai) => {
        const c = armCase(ai, i);
        return [policy, {accuracy: c.e1score.accuracy, pairs: c.e1score.pairs, positive: c.e1score.positive,
          degenerate: c.e1score.degenerate, ari: c.ariAgent, trace: c.trace48}];
      })),
      diffNavNb: diffNavNb[i], diffNbRand: diffNbRand[i]
    }))
  },
  control: {replicates: REPS, pass: controlPass, arms: controlArms},
  h1: {diffs: diffNavNb, wins: h1Wins, permP: h1PermP, gate: h1Gate,
    rigDiffs: diffNbRand, rigWins, rigPermP, rigGate, rigPass, verdict: h1Verdict},
  h2: {
    primaryArm: 'nav', nEligible: eligibleIdx.length,
    eligibleSeeds: eligibleIdx.map(i => seeds[i]),
    rows: seeds.map((seed, i) => {
      const h = navRows[i];
      return {seed, hasSurprise: h.hasSurprise, room: h.room, accessPath: h.accessPath,
        accessOrigin: h.accessOrigin, accessMoves: h.accessMoves, affectedPairs: h.affectedPairs,
        unaffectedPairs: h.unaffectedPairs, targetedDiff: h.targetedDiff, unaffectedLoss: h.unaffectedLoss,
        emptyUnaffected: h.emptyUnaffected, totalMoves: h.totalMoves, traceFull: h.traceFull};
    }),
    targetedDiffsEligible: eligibleDiffs, wins: g1Wins, permP: g1PermP, g1Pass,
    losses, meanLoss, margin: G2_MARGIN, g2Pass,
    lossSigns: {positive: losses.filter(x => x > 0).length, zero: losses.filter(x => x === 0).length,
      negative: losses.filter(x => x < 0).length},
    emptyUnaffectedSeeds: navRows.map((h, i) => h && h.emptyUnaffected ? seeds[i] : null).filter(x => x !== null),
    verdict: h2Verdict
  },
  verdict: {h1: h1Verdict, h2: h2Verdict, controlPass, twinVoid}
};
const canonical = djb2(JSON.stringify(ledger));
ledger.canonicalHash = canonical;
return ledger;
