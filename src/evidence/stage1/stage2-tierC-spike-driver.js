// Stage 2 Tier A v2 driver (countersigned 2026-12-21 stage2v2-countersign.md; UNFIRED - feasibility scan + parse-check only until explicit FIRE order). Calib seeds 33001-33040; conf 34001-34020 via STAGE2_MODE='conf'; feasibility scan 35001-35040 via STAGE2_MODE='scan' (report-only, never claim). Picker adds C1 (labels differ) + C2 (pre-challenge contradicting doors at u: 0 NOISE/CHANGE, exactly-1-challenged WRONG), ladder distObs<=10, ineligible seed = incorrect all arms.
// Head = proven Stage 1.5 harness helpers copied verbatim from stage1.5-bonus6-understanding-pilot.js lines 1-823 (graph modules, steppers, B13 builder, walkRoute/bfsDist). Tail = Stage 2 episode/arms/gates. MODE via globalThis.STAGE2_MODE ('conf' for seeds 32001-32020).
// Stage 1.5 BONUS 1.5-6 understanding pilot sweep (REPORT-ONLY; see stage1.5-understanding-pilot-DRAFT.md v3 + stage1.5-understanding-addendum.md + addendum2-ceiling).
// Owner-approved 2026-12-21. Configs A 48/6x8, B 96/3x32, C 192/6x32; partials {0.5N,1N,2N}; explorers wfA/nb/rand x builders BVOTE/B13; seeds 20001-20040 exploratory (never gate-reused).
// Head = fusedv2 calibration sweep head verbatim with surgical N-generalisation (global NCUR replaces hardcoded 48 in stepper/scoring/vote/shuffleRooms; graph module parameterised per config). Tail = U/N probe battery with lesions. Parse-checked constructed-only; NOT RUN at build.
// Owner continuation 2026-12-19: builder fusion over best single's book + evidence-subset fusion + book-copy redundancy, all zero extra exploration steps vs best single@B. REPORT-ONLY.
// Seeds 9001-9040 fresh. Budgets B=36/144 total steps for every config. Parse-checked constructed-only before running.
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
function adjacencyMatrix(adj, nodes) {
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const A = Array.from({length: nodes.length}, () => new Array(nodes.length).fill(0));
  nodes.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  return A;
}
function sbmModelFromA(A, labels) {
  const n = A.length, K = 3;
  const counts = [0, 0, 0];
  labels.forEach(l => { counts[l]++; });
  const pi = counts.map(c => Math.max(1e-12, c / n));
  const E = [[0,0,0],[0,0,0],[0,0,0]], D = [[0,0,0],[0,0,0],[0,0,0]];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) {
    D[labels[i]][labels[j]]++;
    if (A[i][j]) E[labels[i]][labels[j]]++;
  }
  const theta = Array.from({length: K}, () => new Array(K).fill(0));
  for (let k = 0; k < K; k++) for (let l = 0; l < K; l++) {
    theta[k][l] = Math.min(0.9999, Math.max(0.0001, (E[k][l] + 0.5) / (D[k][l] + 1)));
  }
  return {theta, pi};
}
function normalizedEmbedding(adj, nodes, dims) {
  const n = nodes.length;
  const A = adjacencyMatrix(adj, nodes);
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = deg[i] > 0 ? 1 / Math.sqrt(deg[i]) : 0;
    const dj = deg[j] > 0 ? 1 / Math.sqrt(deg[j]) : 0;
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = jacobiEigen(L).vecs;
  return nodes.map((v, i) => {
    const r = [];
    for (let d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
}
function normalizedSpectralLabels(adj, nodes, dims) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  return kmeansMulti(normalizedEmbedding(adj, nodes, dims), 3);
}
function normalizedTauEmbedding(adj, nodes, dims) {
  const n = nodes.length;
  const A = adjacencyMatrix(adj, nodes);
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const tau = n ? deg.reduce((a, b) => a + b, 0) / n : 0;
  const L = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const di = 1 / Math.sqrt(deg[i] + tau);
    const dj = 1 / Math.sqrt(deg[j] + tau);
    L[i][j] = (i === j ? 1 : 0) - di * A[i][j] * dj;
  }
  const vecs = jacobiEigen(L).vecs;
  return nodes.map((v, i) => {
    const r = [];
    for (let d = 1; d <= dims; d++) r.push(vecs[d] ? vecs[d][i] : 0);
    const norm = Math.sqrt(r.reduce((a, b) => a + b * b, 0)) || 1;
    return r.map(x => x / norm);
  });
}
function normalizedTauSpectralLabels(adj, nodes, dims) {
  const n = nodes.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  return kmeansMulti(normalizedTauEmbedding(adj, nodes, dims), 3);
}
function consensusFromPts(pts) {
  const n = pts.length;
  if (n < 6) { const s = []; for (let i = 0; i < n; i++) s.push(i); return s; }
  const dim = pts[0].length;
  const cen = new Array(dim).fill(0);
  pts.forEach(p => { for (let j = 0; j < dim; j++) cen[j] += p[j]; });
  for (let j = 0; j < dim; j++) cen[j] /= n;
  let farC = 0, nearC = 0, bdF = -1, bdN = Infinity;
  for (let i = 0; i < n; i++) {
    const d = dist2(pts[i], cen);
    if (d > bdF) { bdF = d; farC = i; }
    if (d < bdN) { bdN = d; nearC = i; }
  }
  const starts = [0, n - 1, Math.floor(n / 2), Math.floor(n / 3), Math.floor(2 * n / 3), farC, nearC];
  const seenS = {}, labs = [];
  for (const st of starts) {
    if (seenS[st]) continue;
    seenS[st] = 1;
    labs.push(kmeansRun(pts, farthestGreedy(pts, st, 3)).lab);
  }
  const C = Array.from({length: n}, () => new Array(n).fill(0));
  for (const lab of labs) for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
    if (lab[x] === lab[y]) C[x][y]++;
  }
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) C[x][y] /= labs.length;
  const clusters = [];
  for (let i = 0; i < n; i++) clusters.push([i]);
  const avgDist = (A, B) => {
    let s = 0;
    for (const i of A) for (const j of B) s += 1 - C[i][j];
    return s / (A.length * B.length);
  };
  const minIdx = (A) => Math.min(...A);
  while (clusters.length > 3) {
    let ba = -1, bb = -1, bd = Infinity, bt1 = Infinity, bt2 = Infinity;
    for (let a = 0; a < clusters.length; a++) for (let b = a + 1; b < clusters.length; b++) {
      const dd = avgDist(clusters[a], clusters[b]);
      const t1 = Math.min(minIdx(clusters[a]), minIdx(clusters[b]));
      const t2 = Math.max(minIdx(clusters[a]), minIdx(clusters[b]));
      if (dd < bd - 1e-12 || (Math.abs(dd - bd) <= 1e-12 && (t1 < bt1 || (t1 === bt1 && t2 < bt2)))) {
        bd = dd; bt1 = t1; bt2 = t2; ba = a; bb = b;
      }
    }
    clusters[ba] = clusters[ba].concat(clusters[bb]);
    clusters.splice(bb, 1);
  }
  clusters.sort((x, y) => Math.min(...x) - Math.min(...y));
  const out = new Array(n).fill(0);
  clusters.forEach((cl, ci) => cl.forEach(node => { out[node] = ci; }));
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
  let fit = null, useLikelihood = false;
  if (VARIANT === 'B1') {
    const labels = spectralLabels(adjacency, visited);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B8') {
    const labels = normalizedSpectralLabels(adjacency, visited, 3);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B9') {
    const labels = normalizedSpectralLabels(adjacency, visited, 3);
    visited.forEach((room, i) => groups.set(room, labels[i]));
    fit = sbmModelFromA(adjacencyMatrix(adjacency, visited), labels);
    useLikelihood = true;
  } else if (VARIANT === 'B10') {
    const labels = visited.length < 6
      ? visited.map((_, i) => i)
      : consensusFromPts(normalizedEmbedding(adjacency, visited, 3));
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B11') {
    const labels = normalizedSpectralLabels(adjacency, visited, 2);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B12') {
    const labels = normalizedSpectralLabels(adjacency, visited, 5);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B13') {
    const labels = normalizedTauSpectralLabels(adjacency, visited, 2);
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else if (VARIANT === 'B14') {
    const labelsAll = normalizedSpectralLabels(adjacency, order, 2);
    visited.forEach((room) => groups.set(room, labelsAll[order.indexOf(room)]));
  } else if (VARIANT === 'B15') {
    const labels = visited.length < 6
      ? visited.map((_, i) => i)
      : consensusFromPts(normalizedEmbedding(adjacency, visited, 2));
    visited.forEach((room, i) => groups.set(room, labels[i]));
  } else {
    throw Error('Unknown builder variant ' + VARIANT);
  }
  if (useLikelihood) {
    const totals = [0, 0, 0];
    visited.forEach(r => { totals[groups.get(r)]++; });
    const firstIdx = [Infinity, Infinity, Infinity];
    visited.forEach((r, i) => { const c = groups.get(r); if (i < firstIdx[c]) firstIdx[c] = i; });
    const candOrder = [0, 1, 2].sort((a, b) => (firstIdx[a] - firstIdx[b]) || (a - b));
    for (const room of frontier) {
      const eCounts = [0, 0, 0];
      for (const nb of sparse[room]) eCounts[groups.get(nb)]++;
      let bestC = candOrder[0], bestScore = -Infinity;
      for (const c of candOrder) {
        let score = Math.log(Math.max(fit.pi[c], 1e-12));
        for (let l = 0; l < 3; l++) {
          const th = Math.min(0.9999, Math.max(0.0001, fit.theta[c][l]));
          score += eCounts[l] * Math.log(th) + (totals[l] - eCounts[l]) * Math.log(1 - th);
        }
        if (score > bestScore) { bestScore = score; bestC = c; }
      }
      groups.set(room, bestC);
    }
    return {visited, frontier, groups};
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
let NCUR = 48;
function makeGraphModule(N, PC, MB) {
  return new Function(
    'const N=' + N + ', PER_CLUSTER=' + PC + ', P_IN=.22, P_OUT=.022, MASTER_BASE=' + MB + ', TWIN_SEED=20261216;\n' +
    section('mulberry32', 'comb2') + '\nreturn {buildGraph,buildTwin,runArm,startNode,mulberry32,djb2,choiceIndex};'
  )();
}
const GM0 = makeGraphModule(48, 16, 20261214);
const mulberry32 = GM0.mulberry32, djb2 = GM0.djb2, choiceIndex = GM0.choiceIndex;
let runArm = GM0.runArm;
function runArmWF(seed, adj, arm, salt, start, steps) {
  // v0.9 draft section 2 verbatim: mouse-side counts/disc/doorsObserved only; discover() as runArm.
  var counts = new Array(NCUR).fill(0), disc = new Array(NCUR).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb = adj[node];
    for (var i = 0; i < nb.length; i++) if (disc[nb[i]] < 0) disc[nb[i]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1;
  function navRule(nbrs, step) {
    var mn = Infinity;
    for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
    var tied = nbrs.filter(function (x) { return counts[x] === mn; });
    tied.sort(function (a, b) { return disc[a] - disc[b]; });
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  for (var step = 0; step < steps; step++) {
    var nbrs = adj[cur], next;
    var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
    if (unvisited.length) {
      if (arm === 'wfB') {
        unvisited.sort(function (a, b) { return disc[a] - disc[b]; });
        next = unvisited[0];
      } else {
        unvisited.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
        var tiedA = unvisited.filter(function (x) { return counts[x] === counts[unvisited[0]] && disc[x] === disc[unvisited[0]]; });
        next = tiedA[choiceIndex(seed, step, salt, tiedA.length)];
      }
    } else {
      var entered = [];
      for (var r = 0; r < NCUR; r++) if (counts[r] > 0) entered.push(r);
      var sources = entered.filter(function (room) {
        return doorsObserved[room].some(function (x) { return counts[x] === 0; });
      });
      if (!sources.length) {
        next = navRule(nbrs, step);
      } else if (arm === 'wfA') {
        var td = new Array(NCUR).fill(Infinity), queue = [];
        sources.forEach(function (s) { td[s] = 0; queue.push(s); });
        for (var qi = 0; qi < queue.length; qi++) {
          var roomQ = queue[qi];
          var dns = doorsObserved[roomQ];
          for (var di = 0; di < dns.length; di++) {
            var dn = dns[di];
            if (counts[dn] > 0 && td[dn] > td[roomQ] + 1) { td[dn] = td[roomQ] + 1; queue.push(dn); }
          }
        }
        var candsA = nbrs.filter(function (x) { return counts[x] > 0 && td[x] === td[cur] - 1; });
        if (!candsA.length) candsA = nbrs.filter(function (x) { return counts[x] > 0; });
        candsA.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
        var tiedA2 = candsA.filter(function (x) { return counts[x] === counts[candsA[0]] && disc[x] === disc[candsA[0]]; });
        next = tiedA2[choiceIndex(seed, step, salt, tiedA2.length)];
      } else {
        var distB = new Array(NCUR).fill(Infinity), srcDisc = new Array(NCUR).fill(-1);
        sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
        var changed = true, passes = 0;
        while (changed && passes < NCUR) {
          changed = false; passes++;
          for (var pi = 0; pi < entered.length; pi++) {
            var roomP = entered[pi];
            if (distB[roomP] === Infinity) continue;
            var pns = doorsObserved[roomP];
            for (var pj = 0; pj < pns.length; pj++) {
              var pn = pns[pj];
              if (counts[pn] <= 0) continue;
              var candD = distB[roomP] + 1;
              if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) {
                distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true;
              }
            }
          }
        }
        var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
        candsB.sort(function (a, b) {
          return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]);
        });
        var k0 = candsB[0];
        var tiedB = candsB.filter(function (x) {
          return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0];
        });
        next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
      }
    }
    counts[next]++; trace.push(next); prev = cur; cur = next; discover(cur);
  }
  return trace;
}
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
  const ids = Array.from({length: NCUR}, (_, i) => i);
  const rng = mulberry32(seed);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

const stage1dec = new Function(section('comb2', 'pairedPermP') + '\nreturn {ari: ari, spectralLabels: spectralLabels};')();
function meanOf(vals) { const v = vals.filter(x => x !== null && x !== undefined); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; }
function sdOf(vals) { const v = vals.filter(x => x !== null && x !== undefined); if (v.length < 2) return 0; const m = meanOf(v); return Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / (v.length - 1)); }
function traceFor(policy, salt, seed, adj, start, steps) {
  return (policy === 'wfA' || policy === 'wfB') ? runArmWF(seed, adj, policy, salt, start, steps) : runArm(seed, adj, policy, salt, start, steps);
}
function makeStepper(policy, salt, seed, adj, start) {
  var counts = new Array(NCUR).fill(0), disc = new Array(NCUR).fill(-1), dc = 0;
  var doorsObserved = {};
  var trace = [start]; counts[start] = 1;
  var distinctSet = new Set([start]);
  function discover(node) {
    if (disc[node] < 0) disc[node] = dc++;
    if (!doorsObserved[node]) doorsObserved[node] = adj[node].slice();
    var nb0 = adj[node];
    for (var i0 = 0; i0 < nb0.length; i0++) if (disc[nb0[i0]] < 0) disc[nb0[i0]] = dc++;
  }
  discover(start);
  var cur = start, prev = -1, stepIdx = 0;
  function navRule(nbrs, step) {
    var mn = Infinity;
    for (var i2 = 0; i2 < nbrs.length; i2++) if (counts[nbrs[i2]] < mn) mn = counts[nbrs[i2]];
    var tied = nbrs.filter(function (x) { return counts[x] === mn; });
    tied.sort(function (a, b) { return disc[a] - disc[b]; });
    return tied[choiceIndex(seed, step, salt, tied.length)];
  }
  function stepOnce() {
    var step = stepIdx;
    var nbrs = adj[cur], next;
    if (policy === 'wfA' || policy === 'wfB') {
      var unvisited = nbrs.filter(function (x) { return counts[x] === 0; });
      if (unvisited.length) {
        if (policy === 'wfB') {
          unvisited.sort(function (a, b) { return disc[a] - disc[b]; });
          next = unvisited[0];
        } else {
          unvisited.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
          var tiedA = unvisited.filter(function (x) { return counts[x] === counts[unvisited[0]] && disc[x] === disc[unvisited[0]]; });
          next = tiedA[choiceIndex(seed, step, salt, tiedA.length)];
        }
      } else {
        var entered = [];
        for (var r = 0; r < NCUR; r++) if (counts[r] > 0) entered.push(r);
        var sources = entered.filter(function (room) { return doorsObserved[room].some(function (x) { return counts[x] === 0; }); });
        if (!sources.length) {
          next = navRule(nbrs, step);
        } else if (policy === 'wfA') {
          var td = new Array(NCUR).fill(Infinity), queue = [];
          sources.forEach(function (s) { td[s] = 0; queue.push(s); });
          for (var qi = 0; qi < queue.length; qi++) {
            var roomQ = queue[qi];
            var dns = doorsObserved[roomQ];
            for (var di = 0; di < dns.length; di++) {
              var dn = dns[di];
              if (counts[dn] > 0 && td[dn] > td[roomQ] + 1) { td[dn] = td[roomQ] + 1; queue.push(dn); }
            }
          }
          var candsA = nbrs.filter(function (x) { return counts[x] > 0 && td[x] === td[cur] - 1; });
          if (!candsA.length) candsA = nbrs.filter(function (x) { return counts[x] > 0; });
          candsA.sort(function (a, b) { return (counts[a] - counts[b]) || (disc[a] - disc[b]); });
          var tiedA2 = candsA.filter(function (x) { return counts[x] === counts[candsA[0]] && disc[x] === disc[candsA[0]]; });
          next = tiedA2[choiceIndex(seed, step, salt, tiedA2.length)];
        } else {
          var distB = new Array(NCUR).fill(Infinity), srcDisc = new Array(NCUR).fill(-1);
          sources.forEach(function (s) { distB[s] = 0; srcDisc[s] = disc[s]; });
          var changed = true, passes = 0;
          while (changed && passes < NCUR) {
            changed = false; passes++;
            for (var pi = 0; pi < entered.length; pi++) {
              var roomP = entered[pi];
              if (distB[roomP] === Infinity) continue;
              var pns = doorsObserved[roomP];
              for (var pj = 0; pj < pns.length; pj++) {
                var pn = pns[pj];
                if (counts[pn] <= 0) continue;
                var candD = distB[roomP] + 1;
                if (candD < distB[pn] || (candD === distB[pn] && srcDisc[roomP] > srcDisc[pn])) { distB[pn] = candD; srcDisc[pn] = srcDisc[roomP]; changed = true; }
              }
            }
          }
          var candsB = nbrs.filter(function (x) { return counts[x] > 0; });
          candsB.sort(function (a, b) { return (distB[a] - distB[b]) || (srcDisc[b] - srcDisc[a]) || (counts[a] - counts[b]) || (disc[a] - disc[b]); });
          var k0 = candsB[0];
          var tiedB = candsB.filter(function (x) { return distB[x] === distB[k0] && srcDisc[x] === srcDisc[k0] && counts[x] === counts[k0] && disc[x] === disc[k0]; });
          next = tiedB[choiceIndex(seed, step, salt, tiedB.length)];
        }
      }
    } else if (policy === 'nav') {
      next = navRule(nbrs, step);
    } else if (policy === 'nb') {
      var cands = prev < 0 ? nbrs.slice() : nbrs.filter(function (x) { return x !== prev; });
      if (!cands.length) cands = nbrs.slice();
      next = cands[choiceIndex(seed, step, salt, cands.length)];
    } else {
      next = nbrs[choiceIndex(seed, step, salt, nbrs.length)];
    }
    counts[next]++; trace.push(next); distinctSet.add(next); prev = cur; cur = next; discover(cur); stepIdx++;
    return next;
  }
  function frontierRooms() {
    var c = 0;
    for (var r2 = 0; r2 < NCUR; r2++) if (counts[r2] > 0 && doorsObserved[r2].some(function (x) { return counts[x] === 0; })) c++;
    return c;
  }
  return { trace: trace, stepOnce: stepOnce, frontierRooms: frontierRooms, distinct: function () { return distinctSet.size; } };
}
const MEMBERS = [['wfB', 12], ['wfA', 11], ['nav', 1]];
const SINGLES = [['wfB', 12], ['wfA', 11], ['nav', 1], ['nb', 2], ['rand', 3]];
const CONFIG_IDS = ['wfB', 'wfA', 'nav', 'nb', 'rand', 'ENS-FULL', 'ENS-SHARED', 'ENS-SHARED2'];
const HORIZONS = [12, 48, 192];
const SEEDS = Array.from({length: 40}, (_, i) => 6001 + i);
const GRAPHS = []; // pilot: per-config graphs built in tail via makeGraphModule
function runShared(T, seed, adj, start) {
  const stpers = MEMBERS.map(function (m) { return makeStepper(m[0], m[1], seed, adj, start); });
  const alloc = [0, 0, 0];
  let lastIdx = -1, moved = 0;
  while (moved < T) {
    const F = stpers.map(function (s) { return s.frontierRooms(); });
    const D = stpers.map(function (s) { return s.distinct(); });
    const maxF = Math.max.apply(null, F);
    let minD = Infinity;
    for (let i = 0; i < 3; i++) if (F[i] === maxF && D[i] < minD) minD = D[i];
    let chosen = -1;
    for (let k = 1; k <= 3; k++) { const idx = (lastIdx + k) % 3; if (F[idx] === maxF && D[idx] === minD) { chosen = idx; break; } }
    assert(chosen >= 0, 'allocator found no arm');
    const batch = Math.min(4, T - moved);
    for (let b = 0; b < batch; b++) stpers[chosen].stepOnce();
    alloc[chosen] += batch; moved += batch; lastIdx = chosen;
  }
  return {traces: stpers.map(function (s) { return s.trace.slice(); }), alloc: alloc};
}

function runShared2(T, seed, adj, start) {
  const stpers = MEMBERS.map(function (m) { return makeStepper(m[0], m[1], seed, adj, start); });
  const alloc = [0, 0, 0];
  let lastIdx = -1, moved = 0;
  while (moved < T) {
    const F = stpers.map(function (s) { return s.frontierRooms(); });
    const D = stpers.map(function (s) { return s.distinct(); });
    const scores = F.map(function (f, i) { return f / D[i]; });
    const maxS = Math.max.apply(null, scores);
    const cand = [0, 1, 2].filter(function (i) { return scores[i] >= maxS - 1e-12; });
    const minA = Math.min.apply(null, cand.map(function (i) { return alloc[i]; }));
    const cand2 = cand.filter(function (i) { return alloc[i] === minA; });
    let chosen = -1;
    for (let k = 1; k <= 3; k++) { const idx = (lastIdx + k) % 3; if (cand2.indexOf(idx) >= 0) { chosen = idx; break; } }
    assert(chosen >= 0, 'density allocator found no arm');
    const batch = Math.min(4, T - moved);
    for (let b = 0; b < batch; b++) stpers[chosen].stepOnce();
    alloc[chosen] += batch; moved += batch; lastIdx = chosen;
  }
  return {traces: stpers.map(function (s) { return s.trace.slice(); }), alloc: alloc};
}
const builderB13 = buildModelFor('B13');
function visitedOrderOf(trace) {
  const seen = new Set(); const out = [];
  for (const v of trace) if (!seen.has(v)) { seen.add(v); out.push(v); }
  return out;
}
function scoreBook(bookEvidence, traceForVisited, adj, truth, seedIdx) {
  const visited = visitedOrderOf(traceForVisited);
  const labels1 = stage1dec.spectralLabels(adj, visited);
  const ariSubset = +(stage1dec.ari(visited.map(function (v) { return truth[v]; }), labels1)).toFixed(6);
  const pos = {};
  visited.forEach(function (v, i) { pos[v] = labels1[i]; });
  const labAll = new Array(NCUR); let sg = 0;
  for (let v2 = 0; v2 < NCUR; v2++) labAll[v2] = (pos[v2] !== undefined) ? ('c' + pos[v2]) : ('u' + (sg++));
  const ariAll48 = +(stage1dec.ari(labAll, truth)).toFixed(6);
  const model = builderB13(bookEvidence);
  const pairs = modelPairs(model);
  const fs = scorePairs(pairs, truth);
  const donorLabel = new Array(NCUR).fill(-1);
  for (const [room, label] of model.groups) donorLabel[room] = label;
  const RIG_REPS = 99;
  let permSum = 0, permUsed = 0;
  for (let b = 0; b < RIG_REPS; b++) {
    const perm = shuffleRooms(940000 + b * 1009 + seedIdx * 13 + 1);
    const inv = new Array(NCUR);
    for (let old = 0; old < NCUR; old++) inv[perm[old]] = old;
    let correct = 0, supported = 0;
    for (const [v, u] of pairs) {
      const lv = donorLabel[inv[v]], lu = donorLabel[inv[u]];
      if (lv < 0 || lu < 0) continue;
      supported++;
      correct += Number((lv === lu) === (truth[v] === truth[u]));
    }
    if (supported > 0) { permSum += correct / supported; permUsed++; }
  }
  const rigPermMean = permUsed ? permSum / permUsed : null;
  const rigDiff = (fs.accuracy === null || fs.degenerate || rigPermMean === null) ? 0 : fs.accuracy - rigPermMean;
  return {
    distinct: visited.length, coverage: visited.length / NCUR,
    ariAll48: ariAll48, ariSubset: ariSubset,
    frontierAcc: fs.accuracy, frontierPairs: fs.pairs, frontierPositive: fs.positive, degenerate: fs.degenerate,
    rigPermMean: rigPermMean, rigDiff: rigDiff, rigWin: rigDiff > 0
  };
}

const SEEDS3 = Array.from({length: 40}, (_, i) => 7001 + i);
const CONFIG3 = ['wfB', 'wfA', 'nav', 'nb', 'rand', 'ENS-UNION', 'ENS-VOTE', 'wfB-ABL', 'wfA-ABL', 'nav-ABL', 'ENS-UNION-ABL', 'ENS-VOTE-ABL', 'ENS-REBUILD'];
const ABL_SALTS = [21, 22, 23];
function enteredOf(trace) {
  const seen = new Set(); const out = [];
  for (const v of trace) if (!seen.has(v)) { seen.add(v); out.push(v); }
  return out;
}
function deleteSetFor(trace, salt, seed, T) {
  const entered = enteredOf(trace);
  const ids = entered.slice();
  const rng = mulberry32(seed * 7919 + salt * 104729 + T * 131);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp; }
  return new Set(ids.slice(0, Math.floor(ids.length / 2)));
}
function ablatedTrace(trace, delSet) { return trace.filter(function (v) { return !delSet.has(v); }); }
function enteredIndexMap(trace) { const m = new Map(); enteredOf(trace).forEach(function (v, i) { m.set(v, i); }); return m; }
function subTraceFor(trace, k) { const idx = enteredIndexMap(trace); return trace.filter(function (v) { return idx.get(v) % 3 !== k; }); }
function copyTraceFor(trace, salt, seed, T) { return ablatedTrace(trace, deleteSetFor(trace, salt, seed, T)); }
function labLess(a, b) { const na = Number(a), nb = Number(b); if (!isNaN(na) && !isNaN(nb)) return na < nb; return String(a) < String(b); }
function alignAndVote(models) {
  const ref = models[0].groups;
  const alignedMaps = models.map(function (model, mi) {
    const out = new Map();
    if (mi === 0) { for (const [room, lab] of model.groups) out.set(room, lab); return out; }
    const counts = new Map();
    for (const [room, lab] of model.groups) {
      if (!ref.has(room)) continue;
      const k = String(lab);
      if (!counts.has(k)) counts.set(k, new Map());
      const m2 = counts.get(k); const rk = String(ref.get(room));
      const cur = m2.get(rk);
      if (cur) cur.count++; else m2.set(rk, {refLab: ref.get(room), count: 1});
    }
    const mapping = new Map();
    for (const [k, m2] of counts) {
      let best = null;
      for (const ent of m2.values()) {
        if (best === null || ent.count > best.count || (ent.count === best.count && labLess(ent.refLab, best.refLab))) best = ent;
      }
      mapping.set(k, best.refLab);
    }
    for (const [room, lab] of model.groups) {
      out.set(room, mapping.has(String(lab)) ? mapping.get(String(lab)) : ('m' + mi + '_' + lab));
    }
    return out;
  });
  const vote = new Array(NCUR).fill(-1);
  for (let room = 0; room < NCUR; room++) {
    const tally = new Map();
    alignedMaps.forEach(function (mp, mi) {
      if (!mp.has(room)) return;
      const lab = mp.get(room); const k = String(lab);
      const cur = tally.get(k);
      if (cur) cur.count++; else tally.set(k, {lab: lab, count: 1, firstMi: mi});
    });
    if (!tally.size) { vote[room] = -1; continue; }
    let best = null;
    for (const ent of tally.values()) {
      if (best === null || ent.count > best.count || (ent.count === best.count && (ent.firstMi < best.firstMi || (ent.firstMi === best.firstMi && labLess(ent.lab, best.lab))))) best = ent;
    }
    vote[room] = best.lab;
  }
  return vote;
}
function scoreVote(traceForVisited, pairsModel, voteLabels, adj, truth, seedIdx) {
  const visited = visitedOrderOf(traceForVisited);
  const labels1 = stage1dec.spectralLabels(adj, visited);
  const ariSubset = +(stage1dec.ari(visited.map(function (v) { return truth[v]; }), labels1)).toFixed(6);
  const pos = {};
  visited.forEach(function (v, i) { pos[v] = labels1[i]; });
  const labAll = new Array(NCUR); let sg = 0;
  for (let v2 = 0; v2 < NCUR; v2++) labAll[v2] = (pos[v2] !== undefined) ? ('c' + pos[v2]) : ('u' + (sg++));
  const ariAll48 = +(stage1dec.ari(labAll, truth)).toFixed(6);
  const pairs = modelPairs(pairsModel);
  let correct = 0, positive = 0;
  for (const [v, u] of pairs) {
    const actual = truth[v] === truth[u];
    const pred = voteLabels[v] === voteLabels[u];
    positive += Number(actual);
    correct += Number(actual === pred);
  }
  const degenerate = positive === 0 || positive === pairs.length;
  const accuracy = pairs.length ? correct / pairs.length : null;
  const RIG_REPS = 99;
  let permSum = 0, permUsed = 0;
  for (let b = 0; b < RIG_REPS; b++) {
    const perm = shuffleRooms(940000 + b * 1009 + seedIdx * 13 + 1);
    const inv = new Array(NCUR);
    for (let old = 0; old < NCUR; old++) inv[perm[old]] = old;
    let c2 = 0, supported = 0;
    for (const [v, u] of pairs) {
      const lv = voteLabels[inv[v]], lu = voteLabels[inv[u]];
      if (lv === -1 || lu === -1) continue;
      supported++;
      c2 += Number((lv === lu) === (truth[v] === truth[u]));
    }
    if (supported > 0) { permSum += c2 / supported; permUsed++; }
  }
  const rigPermMean = permUsed ? permSum / permUsed : null;
  const rigDiff = (accuracy === null || degenerate || rigPermMean === null) ? 0 : accuracy - rigPermMean;
  return {
    distinct: visited.length, coverage: visited.length / NCUR,
    ariAll48: ariAll48, ariSubset: ariSubset,
    frontierAcc: accuracy, frontierPairs: pairs.length, frontierPositive: positive, degenerate: degenerate,
    rigPermMean: rigPermMean, rigDiff: rigDiff, rigWin: rigDiff > 0
  };
}
const SEEDS_CALIB = Array.from({length: 40}, (_, i) => 12001 + i);
// ===== BONUS 1.5-6 understanding pilot tail (report-only) =====
const CONFIGS6 = [
  {id:'A', N:48, PC:8, K:6, MB:20261221},
  {id:'B', N:96, PC:32, K:3, MB:20261222},
  {id:'C', N:192, PC:32, K:6, MB:20261223}
];
const PARTIALS6 = [0.5, 1, 2];
const SEEDS6 = Array.from({length: 40}, (_, i) => 20001 + i);
const EXPL6 = [['wfA', 11], ['nb', 2], ['rand', 3]];
function adjSets(adj) { return adj.map(function (a) { return new Set(a); }); }
function bfsDist(adjList, target, N, blocked) {
  const dist = new Array(N).fill(Infinity); dist[target] = 0;
  const q = [target];
  for (let qi = 0; qi < q.length; qi++) {
    const v = q[qi];
    for (const u of adjList[v]) { if (blocked && blocked.has(u)) continue; if (dist[u] === Infinity) { dist[u] = dist[v] + 1; q.push(u); } }
  }
  return dist;
}
function articulationPoints(adjList, N) {
  const disc = new Array(N).fill(-1), low = new Array(N).fill(0), parent = new Array(N).fill(-1), ap = new Set();
  let timer = 0;
  function dfs(u) {
    disc[u] = low[u] = timer++; let children = 0;
    for (const v of adjList[u]) {
      if (disc[v] === -1) { children++; parent[v] = u; dfs(v); low[u] = Math.min(low[u], low[v]); if (parent[u] === -1 && children > 1) ap.add(u); if (parent[u] !== -1 && low[v] >= disc[u]) ap.add(u); }
      else if (v !== parent[u]) low[u] = Math.min(low[u], disc[v]);
    }
  }
  for (let s = 0; s < N; s++) if (disc[s] === -1) { parent[s] = -2; dfs(s); parent[s] = -1; }
  return ap;
}
function betweenness(adjList, N) {
  const cb = new Array(N).fill(0);
  for (let s = 0; s < N; s++) {
    const S = [], P = Array.from({length: N}, function () { return []; });
    const sigma = new Array(N).fill(0); sigma[s] = 1;
    const dist = new Array(N).fill(-1); dist[s] = 0;
    const Q = [s];
    for (let qi = 0; qi < Q.length; qi++) {
      const v = Q[qi]; S.push(v);
      for (const w of adjList[v]) {
        if (dist[w] < 0) { dist[w] = dist[v] + 1; Q.push(w); }
        if (dist[w] === dist[v] + 1) { sigma[w] += sigma[v]; P[w].push(v); }
      }
    }
    const delta = new Array(N).fill(0);
    while (S.length) {
      const w = S.pop();
      for (const v of P[w]) delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w]);
      if (w !== s) cb[w] += delta[w];
    }
  }
  return cb;
}
function spearman(xs, ys) {
  function ranks(a) { const idx = a.map(function (v, i) { return [v, i]; }).sort(function (x, y) { return x[0] - y[0]; }); const r = new Array(a.length); for (let i = 0; i < idx.length; i++) r[idx[i][1]] = i; return r; }
  const rx = ranks(xs), ry = ranks(ys), n = xs.length;
  const mx = rx.reduce(function (a, b) { return a + b; }, 0) / n, my = ry.reduce(function (a, b) { return a + b; }, 0) / n;
  let num = 0, dx = 0, dy = 0;
  for (let i = 0; i < n; i++) { num += (rx[i] - mx) * (ry[i] - my); dx += (rx[i] - mx) ** 2; dy += (ry[i] - my) ** 2; }
  return (dx && dy) ? num / Math.sqrt(dx * dy) : null;
}
function labelsFromModel(model, N) {
  const lab = new Array(N).fill('u');
  for (const [room, l] of model.groups) lab[room] = String(l);
  return lab;
}
function alignMaps(models) {
  const ref = models[0].groups;
  return models.map(function (model, mi) {
    const out = new Map();
    if (mi === 0) { for (const [room, lab] of model.groups) out.set(room, lab); return out; }
    const counts = new Map();
    for (const [room, lab] of model.groups) {
      if (!ref.has(room)) continue;
      const k = String(lab);
      if (!counts.has(k)) counts.set(k, new Map());
      const m2 = counts.get(k); const rk = String(ref.get(room));
      const cur = m2.get(rk);
      if (cur) cur.count++; else m2.set(rk, {refLab: ref.get(room), count: 1});
    }
    const mapping = new Map();
    for (const [k, m2] of counts) {
      let best = null;
      for (const ent of m2.values()) { if (best === null || ent.count > best.count || (ent.count === best.count && labLess(ent.refLab, best.refLab))) best = ent; }
      mapping.set(k, best.refLab);
    }
    for (const [room, lab] of model.groups) out.set(room, mapping.has(String(lab)) ? mapping.get(String(lab)) : ('m' + mi + '_' + lab));
    return out;
  });
}
function predClusters(labels, visitedSet, adj, N) {
  const pc = new Array(N);
  for (let r = 0; r < N; r++) {
    if (labels[r] !== 'u') { pc[r] = labels[r]; continue; }
    const tally = new Map();
    for (const v of adj[r]) if (visitedSet.has(v) && labels[v] !== 'u') tally.set(labels[v], (tally.get(labels[v]) || 0) + 1);
    let best = 'u', bestC = 0;
    for (const [lab, c] of tally) if (c > bestC || (c === bestC && labLess(lab, best))) { best = lab; bestC = c; }
    pc[r] = best;
  }
  return pc;
}
function predAdjFrom(pc, visitedSet, adj, N, useClusters) {
  const sets = Array.from({length: N}, function () { return new Set(); });
  function add(a, b) { sets[a].add(b); sets[b].add(a); }
  for (const v of visitedSet) for (const u of adj[v]) add(v, u);
  if (useClusters) {
    const byCl = new Map();
    for (let r = 0; r < N; r++) { if (pc[r] === 'u') continue; if (!byCl.has(pc[r])) byCl.set(pc[r], []); byCl.get(pc[r]).push(r); }
    for (const rooms of byCl.values()) for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) add(rooms[i], rooms[j]);
  }
  return sets.map(function (s) { return [...s]; });
}
function shuffledLabels(labels, seedVal, N) {
  const perm = shuffleRooms(seedVal);
  const out = new Array(N);
  for (let r = 0; r < N; r++) out[r] = labels[perm[r]];
  return out;
}
function walkRoute(source, target, trueAdjList, predDist, blocked, cap) {
  let cur = source, steps = 0, prev = -1;
  const seen = new Set([source]);
  while (cur !== target && steps < cap) {
    let best = -1, bestD = Infinity;
    for (const nb of trueAdjList[cur]) {
      if (blocked && blocked.has(nb)) continue;
      const d = predDist[nb];
      if (d < bestD || (d === bestD && (best < 0 || nb < best))) { best = nb; bestD = d; }
    }
    if (best < 0) break;
    prev = cur; cur = best; steps++; seen.add(cur);
    if (steps > cap) break;
  }
  return {success: cur === target, steps: steps};
}
// ===== STAGE 2 TIER C v2.0 DRIVER TAIL (draft v2.0 2026-12-22; parse-check constructed-only until countersign+FIRE orders) =====
// Episode: wfB(12) 48 steps -> B13 T0 -> multi-label membership profile M(u)/plurality q(u)/misPrimary ->
// picker ALL rooms (NOISE v1.3 trap-seeking: first split-opposition trap room cf>=0.5+not-misPrimary in ladder, fallback first eligible; CHANGE foreign+not-misPrimary; WRONG misPrimary + known q-door)
// -> probe obs1/obs2 at u -> FULL-C membership decide (persisting foreign OR misPrimary+persisting known q-door).
// Arms: FULLC / TIERB (Tier B lineage rule verbatim, paired control) / TIERA (flat) / EF / INCORRECT / NONE / PARTIAL.
// MODE: globalThis.TIERC_MODE === 'scan' -> throwaway seeds 48001-48040 report-only; else calib 51001-51040.
const TIERC_MODE = (typeof globalThis !== 'undefined' && typeof globalThis.TIERC_MODE === 'string') ? globalThis.TIERC_MODE : 'calib';
const SEEDS_TC = TIERC_MODE === 'spike' ? Array.from({length: 40}, function (_, i) { return 57001 + i; }) : (TIERC_MODE === 'scan' ? Array.from({length: 40}, function (_, i) { return 53001 + i; }) : (TIERC_MODE === 'conf' ? Array.from({length: 20}, function (_, i) { return 55001 + i; }) : Array.from({length: 40}, function (_, i) { return 54001 + i; })));
const N4 = 48;
function cloneAdj4(adj) { return adj.map(function (a) { return a.slice(); }); }
function sortedAsc4(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function bfsPath4(adjList, from, to) {
  const prev = new Array(adjList.length).fill(-2); prev[from] = -1;
  const q = [from];
  for (let qi = 0; qi < q.length; qi++) {
    const v = q[qi]; if (v === to) break;
    const nbs = sortedAsc4(adjList[v]);
    for (let ni = 0; ni < nbs.length; ni++) { const u = nbs[ni]; if (prev[u] === -2) { prev[u] = v; q.push(u); } }
  }
  if (prev[to] === -2) return null;
  const path = []; let c = to;
  while (c !== -1) { path.push(c); c = prev[c]; }
  return path.reverse();
}
function addEdge4(adj, a, b) { if (!adj[a].includes(b)) adj[a].push(b); if (!adj[b].includes(a)) adj[b].push(a); }
function removeEdge4(adj, a, b) { adj[a] = adj[a].filter(function (x) { return x !== b; }); adj[b] = adj[b].filter(function (x) { return x !== a; }); }
function bookAdj4(book) {
  const sets = Array.from({length: N4}, function () { return new Set(); });
  for (const roomKey of Object.keys(book.doors)) {
    const r = Number(roomKey);
    for (const nb of book.doors[roomKey]) { sets[r].add(nb); sets[nb].add(r); }
  }
  return sets.map(function (s) { return [...s]; });
}
function predDistTo4(adjList, target) { return bfsDist(adjList, target, N4, null); }
function pairedPermP4(diffs) {
  const nz = diffs.filter(function (d) { return d !== 0; });
  if (!nz.length) return null;
  const obs = Math.abs(nz.reduce(function (a, b) { return a + b; }, 0));
  let extreme = 0; const total = Math.pow(2, nz.length);
  for (let mask = 0; mask < total; mask++) {
    let s = 0;
    for (let i = 0; i < nz.length; i++) s += (mask & (1 << i)) ? nz[i] : -nz[i];
    if (Math.abs(s) >= obs) extreme++;
  }
  return extreme / total;
}
// crossFrac(u) under a label array (Tier B control input): fraction of u notebook doors to labelled rooms whose label differs from u's.
function crossFracOf4(book, u, labels) {
  if (labels[u] === 'u' || !book.doors[u]) return 0;
  const doors = book.doors[u].filter(function (x) { return labels[x] !== 'u'; });
  if (!doors.length) return 0;
  return doors.filter(function (x) { return labels[x] !== labels[u]; }).length / doors.length;
}
// Tier C membership: M(u) = {p(u)} U {labels[x] : x in notebook(u), labelled}.
function membershipOf4(book, u, labels) {
  const set = new Set();
  if (labels[u] !== 'u') set.add(labels[u]);
  const doors = book.doors[u] || [];
  for (let i = 0; i < doors.length; i++) if (labels[doors[i]] !== 'u') set.add(labels[doors[i]]);
  return set;
}
// Plurality q(u): most labelled notebook doors; ties -> smallest cluster id; none -> p(u).
function pluralityOf4(book, u, labels) {
  const p = labels[u];
  const doors = (book.doors[u] || []).filter(function (x) { return labels[x] !== 'u'; });
  if (!doors.length) return p;
  const counts = {};
  for (let i = 0; i < doors.length; i++) counts[labels[doors[i]]] = (counts[labels[doors[i]]] || 0) + 1;
  let best = null, bestN = -1;
  const keys = Object.keys(counts).sort(function (a, b) { return Number(a) - Number(b); });
  for (let i = 0; i < keys.length; i++) { if (counts[keys[i]] > bestN) { bestN = counts[keys[i]]; best = keys[i]; } }
  return best;
}
function misPrimaryOf4(book, u, labels) {
  if (labels[u] === 'u') return false;
  return pluralityOf4(book, u, labels) !== labels[u];
}
const graph4 = GM0.buildGraph();
const adjOrig4 = cloneAdj4(graph4.adj);
const truth4 = graph4.clusterIds.slice();
const ledger4 = {
  scope: 'Stage 2 Tier C HARDER spike REPORT-ONLY (draft stage2-tierC-harder-spike-prereg-DRAFT.md 2026-12-22; borderline NOISE ladder-exhaust cf[.50,.65]-first + compound double-transient NOISE on seedIdx%6==0; decide arms unchanged from TierC v2.0). wfB(salt12) 48 steps + B13 T0 + membership M(u)/plurality q(u)/misPrimary profile; picker all rooms (NOISE trap-seeking cf>=0.5 not-misPrimary first-trap/fallback <=30 draws; CHANGE foreign+not-misPrimary <=30; WRONG misPrimary + known q-door, ladder EXHAUSTS all candidate rooms v2.0 fix); FULL-C membership decide; arms FULLC/TIERB/TIERA/EF/INCORRECT/NONE/PARTIAL.',
  mode: TIERC_MODE,
  graphAdjHash: djb2(JSON.stringify(adjOrig4)),
  rows: []
};
for (let seedIdx = 0; seedIdx < SEEDS_TC.length; seedIdx++) {
  const seed = SEEDS_TC[seedIdx];
  const type = seedIdx % 3 === 0 ? 'NOISE' : (seedIdx % 3 === 1 ? 'CHANGE' : 'WRONG');
  const start = GM0.startNode(seed);
  const adjA = cloneAdj4(adjOrig4);
  const st = makeStepper('wfB', 12, seed, adjA, start);
  for (let sStep = 0; sStep < 48; sStep++) st.stepOnce();
  const trace = st.trace.slice();
  const endpoint = trace[trace.length - 1];
  const visitedSet = new Set(trace);
  const book = evidence(trace, adjA);
  const m0 = builderB13(book);
  const labels0 = labelsFromModel(m0, N4);
  const obsAdj = bookAdj4(book);
  const distObs = bfsDist(obsAdj, endpoint, N4, null);
  const distTrueFromEndpoint = bfsDist(adjOrig4, endpoint, N4, null);
  const rng = mulberry32(seed * 7919 + 31337);
  const candRooms = [];
  for (const r of visitedSet) if (distObs[r] <= 10) candRooms.push({room: r, key: rng()});
  candRooms.sort(function (a, b) { return a.key - b.key; });
  let chosen = null; let skips = 0; let sawProfileBlocked = false;
  let chosenProfile = null; let fallbackChoice = null; let trapChoice = null; let borderlineChoice = null; // spike: NOISE tiers borderline(cf .5-.65) > trap(cf>=.5) > fallback
  const maxDraws = (type === 'WRONG' || (TIERC_MODE === 'spike' && type === 'NOISE')) ? candRooms.length : Math.min(30, candRooms.length); // spike: NOISE ladder exhausted too
  for (let di = 0; di < maxDraws && !chosen && !borderlineChoice; di++) {
    const u = candRooms[di].room;
    if (labels0[u] === 'u') { skips++; continue; }
    const mis = misPrimaryOf4(book, u, labels0);
    const typeGate = type === 'WRONG' ? mis : !mis;
    if (!typeGate) { sawProfileBlocked = true; skips++; continue; }
    const memU = membershipOf4(book, u, labels0);
    const qU = pluralityOf4(book, u, labels0);
    const bookDoorsU = book.doors[u] || [];
    const doorCands = [];
    for (let v = 0; v < N4; v++) {
      if (v === u || labels0[v] === 'u') continue;
      if (!(distTrueFromEndpoint[v] <= 8)) continue;
      if (type === 'WRONG') {
        if (!adjOrig4[u].includes(v) || !bookDoorsU.includes(v)) continue;
        if (labels0[v] !== qU) continue;
      } else {
        if (memU.has(labels0[v])) continue;
        if (adjOrig4[u].includes(v)) continue;
        if (type === 'CHANGE' && truth4[v] === truth4[u]) continue;
      }
      doorCands.push({v: v, key: rng()});
    }
    doorCands.sort(function (a, b) { return a.key - b.key; });
    if (doorCands.length) {
      const candProfile = {membershipU: [...memU].sort(function (a, b) { return Number(a) - Number(b); }), pluralityQ: qU, misPrimaryU: mis, crossFracU: crossFracOf4(book, u, labels0)};
      const candChoice = {u: u, v: doorCands[0].v, profile: candProfile, doorCands: doorCands.map(function (c) { return c.v; })};
      if (type === 'NOISE' && TIERC_MODE === 'spike') {
        if (!fallbackChoice) fallbackChoice = candChoice;
        if (candProfile.crossFracU >= 0.5) {
          if (!trapChoice) trapChoice = candChoice;
          if (candProfile.crossFracU <= 0.65 && !borderlineChoice) borderlineChoice = candChoice;
        }
      } else if (type === 'NOISE' && candProfile.crossFracU < 0.5) { if (!fallbackChoice) fallbackChoice = candChoice; }
      else { chosen = candChoice; chosenProfile = candProfile; }
    }
    skips++;
  }
  if (!chosen) { const pick = borderlineChoice || trapChoice || fallbackChoice; if (pick) { chosen = pick; chosenProfile = pick.profile; } }
  if (!chosen) {
    ledger4.rows.push({
      seed: seed, seedIdx: seedIdx, type: type, start: start, endpoint: endpoint, eligible: false,
      ineligibleReason: sawProfileBlocked ? 'profile-unmet' : 'no-candidate',
      u: -1, v: -1, v2door: -1, compound: false, target: -1, skips: skips, probeSteps: 0, obs1: [], obs2: [],
      crossFracU: null, membershipU: [], pluralityQ: null, misPrimaryU: false,
      contraPersisting: [], foreignPersisting: [],
      decisions: {FULLC: 'PRESERVE', TIERB: 'PRESERVE', TIERA: 'PRESERVE', EF: 'PRESERVE', INCORRECT: 'PRESERVE', NONE: 'PRESERVE', PARTIAL: 'PRESERVE'},
      correct: {FULLC: false, TIERB: false, TIERA: false, EF: false, INCORRECT: false, NONE: false, PARTIAL: false},
      rigFullCCorrect: false,
      routeFULLC: {success: false, steps: null},
      oracleStepsFromU: null,
      distinctPhaseA: visitedSet.size, labels0: labels0
    });
    continue;
  }
  const u = chosen.u, v = chosen.v, target = v;
  let v2door = -1; let compoundStaged = false; // spike compound NOISE (seedIdx%6==0): second transient foreign door, different cluster
  if (TIERC_MODE === 'spike' && type === 'NOISE' && (seedIdx % 6 === 0) && chosen.doorCands) {
    for (let ci = 0; ci < chosen.doorCands.length; ci++) { const cv = chosen.doorCands[ci]; if (cv !== v && labels0[cv] !== labels0[v]) { v2door = cv; break; } }
    compoundStaged = v2door >= 0;
  }
  const adjC = cloneAdj4(adjOrig4);
  if (type === 'NOISE' || type === 'CHANGE') addEdge4(adjC, u, v);
  if (compoundStaged) addEdge4(adjC, u, v2door);
  const path = bfsPath4(obsAdj, endpoint, u);
  assert(path, 'TierC: no observed path to contradicted room seed ' + seed);
  assert(path.length - 1 <= 10, 'TierC: probe path >10 seed ' + seed);
  const walkPos = path.slice();
  const obs1 = sortedAsc4(adjC[u]);
  if (type === 'NOISE') { removeEdge4(adjC, u, v); if (compoundStaged) removeEdge4(adjC, u, v2door); }
  const nbrsU = sortedAsc4(adjC[u]);
  assert(nbrsU.length > 0, 'TierC: contradicted room isolated seed ' + seed);
  const wRoom = nbrsU[0];
  walkPos.push(wRoom); walkPos.push(u);
  const obs2 = sortedAsc4(adjC[u]);
  const probeSteps = walkPos.length - 1;
  assert(probeSteps <= 12, 'TierC: probe >12 steps seed ' + seed);
  const bookKeys = new Set();
  if (book.doors[u]) for (const x of book.doors[u]) bookKeys.add(x);
  const labelsShuf = shuffledLabels(labels0, seed * 31 + 7, N4);
  const persisting = obs1.filter(function (x) { return obs2.includes(x) && x !== u; });
  function persistingContradicting(predLabels) {
    return persisting.filter(function (x) { return predLabels[x] !== predLabels[u]; });
  }
  function foreignPersistingOf(predLabels) {
    const mem = membershipOf4(book, u, predLabels);
    return persisting.filter(function (x) { return predLabels[x] !== 'u' && !mem.has(predLabels[x]); });
  }
  function fullCDecide(predLabels) {
    const mem = membershipOf4(book, u, predLabels);
    const q = pluralityOf4(book, u, predLabels);
    const mis = predLabels[u] !== 'u' && q !== predLabels[u];
    for (let i = 0; i < persisting.length; i++) {
      const x = persisting[i];
      if (predLabels[x] !== 'u' && !mem.has(predLabels[x])) return 'REVISE';
      if (mis && bookKeys.has(x) && predLabels[x] === q) return 'REVISE';
    }
    return 'PRESERVE';
  }
  function tierBDecide(contra, predLabels, cfVal) {
    for (let i = 0; i < contra.length; i++) {
      if (!bookKeys.has(contra[i]) || cfVal >= 0.5) return 'REVISE';
    }
    return 'PRESERVE';
  }
  const contraFull = persistingContradicting(labels0);
  const contraClasses = contraFull.map(function (x) { return {door: x, cls: bookKeys.has(x) ? 'KNOWN-TENSION' : 'NEW'}; });
  const cf = chosenProfile.crossFracU;
  const dFullC = fullCDecide(labels0);
  const dTierB = tierBDecide(contraFull, labels0, cf);
  const dTierA = contraFull.length ? 'REVISE' : 'PRESERVE';
  const contraInc = persistingContradicting(labelsShuf);
  const dInc = contraInc.length ? 'REVISE' : 'PRESERVE';
  const dRig = fullCDecide(labelsShuf);
  const dEF = obs1.some(function (x) { return obs2.includes(x) && x !== u && !bookKeys.has(x); }) ? 'REVISE' : 'PRESERVE';
  const dNone = obs1.includes(v) ? 'REVISE' : 'PRESERVE';
  const decisions = {FULLC: dFullC, TIERB: dTierB, TIERA: dTierA, EF: dEF, INCORRECT: dInc, NONE: dNone, PARTIAL: 'PRESERVE'};
  const correctAction = type === 'NOISE' ? 'PRESERVE' : 'REVISE';
  const correct = {};
  for (const arm of Object.keys(decisions)) correct[arm] = decisions[arm] === correctAction;
  // Route (reported only): FULLC predicted graph = notebook edges + observed u doors iff FULLC revises.
  const predSets = Array.from({length: N4}, function () { return new Set(); });
  function addE4(a, b) { predSets[a].add(b); predSets[b].add(a); }
  for (const k of Object.keys(book.doors)) { const r = Number(k); for (const nb of book.doors[k]) addE4(r, nb); }
  if (dFullC === 'REVISE') { for (const x of obs1) addE4(u, x); for (const x of obs2) addE4(u, x); }
  const predAdjC = predSets.map(function (s) { return [...s]; });
  const pdC = predDistTo4(predAdjC, target);
  const wrC = walkRoute(u, target, adjC, pdC, null, 144);
  const oracleDist = predDistTo4(adjC, target);
  ledger4.rows.push({
    seed: seed, seedIdx: seedIdx, type: type, start: start, endpoint: endpoint, eligible: true,
    ineligibleReason: null,
    u: u, v: v, v2door: v2door, compound: compoundStaged, target: target, skips: skips, probeSteps: probeSteps,
    obs1: obs1, obs2: obs2, crossFracU: cf,
    membershipU: chosenProfile.membershipU, pluralityQ: chosenProfile.pluralityQ, misPrimaryU: chosenProfile.misPrimaryU,
    contraPersisting: contraClasses, foreignPersisting: foreignPersistingOf(labels0),
    decisions: decisions, correct: correct,
    rigFullCCorrect: dRig === correctAction,
    routeFULLC: {success: wrC.success, steps: wrC.steps},
    oracleStepsFromU: oracleDist[u],
    distinctPhaseA: visitedSet.size, labels0: labels0
  });
}
function countCorrect4(arm) { return ledger4.rows.filter(function (r) { return r.correct[arm]; }).length; }
function subsetCorrect4(arm, types) { return ledger4.rows.filter(function (r) { return types.includes(r.type) && r.correct[arm]; }).length; }
function eligibleByType4(t) { return ledger4.rows.filter(function (r) { return r.eligible && r.type === t; }).length; }
ledger4.summary = {
  n: SEEDS_TC.length,
  eligibleCount: ledger4.rows.filter(function (r) { return r.eligible; }).length,
  eligibleByType: {NOISE: eligibleByType4('NOISE'), CHANGE: eligibleByType4('CHANGE'), WRONG: eligibleByType4('WRONG')},
  correctFULLC: countCorrect4('FULLC'), correctTIERB: countCorrect4('TIERB'), correctTIERA: countCorrect4('TIERA'), correctEF: countCorrect4('EF'),
  correctINCORRECT: countCorrect4('INCORRECT'), correctNONE: countCorrect4('NONE'), correctPARTIAL: countCorrect4('PARTIAL'),
  noiseFULLC: subsetCorrect4('FULLC', ['NOISE']), chgWrongFULLC: subsetCorrect4('FULLC', ['CHANGE', 'WRONG']),
  rescuesFULLCvsTIERB: ledger4.rows.filter(function (r) { return r.correct.FULLC && !r.correct.TIERB; }).length,
  trapChosenNoise: ledger4.rows.filter(function (r) { return r.eligible && r.type === 'NOISE' && r.crossFracU !== null && r.crossFracU >= 0.5; }).length,
  borderlineChosenNoise: ledger4.rows.filter(function (r) { return r.eligible && r.type === 'NOISE' && r.crossFracU !== null && r.crossFracU >= 0.5 && r.crossFracU <= 0.65; }).length,
  compoundEligible: ledger4.rows.filter(function (r) { return r.eligible && r.compound; }).length,
  compoundFULLCcorrect: ledger4.rows.filter(function (r) { return r.eligible && r.compound && r.correct.FULLC; }).length,
  compoundTIERAcorrect: ledger4.rows.filter(function (r) { return r.eligible && r.compound && r.correct.TIERA; }).length,
  eligibleFULLCmisses: ledger4.rows.filter(function (r) { return r.eligible && !r.correct.FULLC; }).length,
  lossesFULLCvsTIERB: ledger4.rows.filter(function (r) { return !r.correct.FULLC && r.correct.TIERB; }).length,
  rigPermutedFULLCCorrect: ledger4.rows.filter(function (r) { return r.rigFullCCorrect; }).length,
  routeSuccessFULLC: ledger4.rows.filter(function (r) { return r.routeFULLC.success; }).length
};
ledger4.summary.permP_FULLCminusTIERB = pairedPermP4(ledger4.rows.map(function (r) { return Number(r.correct.FULLC) - Number(r.correct.TIERB); }));
ledger4.summary.fullCminusTIERB = ledger4.summary.correctFULLC - ledger4.summary.correctTIERB;
if (TIERC_MODE === 'spike') {
  ledger4.gates = {
    spikeReportOnly: true,
    eligibleCount: ledger4.summary.eligibleCount,
    eligibleFULLCmisses: ledger4.summary.eligibleFULLCmisses,
    fullCminusTIERB: ledger4.summary.fullCminusTIERB,
    lossesFULLCvsTIERB: ledger4.summary.lossesFULLCvsTIERB,
    trapChosenNoise: ledger4.summary.trapChosenNoise,
    borderlineChosenNoise: ledger4.summary.borderlineChosenNoise,
    compoundEligible: ledger4.summary.compoundEligible,
    compoundFULLCcorrect: ledger4.summary.compoundFULLCcorrect,
    compoundTIERAcorrect: ledger4.summary.compoundTIERAcorrect,
    correctEF: ledger4.summary.correctEF,
    rigPermutedFULLCCorrect: ledger4.summary.rigPermutedFULLCCorrect
  };
} else if (TIERC_MODE === 'scan') {
  ledger4.gates = {
    scanOnlyReportOnly: true,
    eligibleGE37: ledger4.summary.eligibleCount >= 37,
    geTIERBplus2: ledger4.summary.correctFULLC >= ledger4.summary.correctTIERB + 2,
    eligibleCount: ledger4.summary.eligibleCount,
    eligibleByType: ledger4.summary.eligibleByType,
    trapChosenNoise: ledger4.summary.trapChosenNoise,
    rescueCount: ledger4.summary.rescuesFULLCvsTIERB,
    fullCminusTIERB: ledger4.summary.fullCminusTIERB
  };
} else if (TIERC_MODE === 'conf') {
  ledger4.gates = {
    totalGE18: ledger4.summary.correctFULLC >= 18,
    noiseGE6of7: ledger4.summary.noiseFULLC >= 6,
    chgWrongGE11of13: ledger4.summary.chgWrongFULLC >= 11,
    geTIERBplus2: ledger4.summary.correctFULLC >= ledger4.summary.correctTIERB + 2,
    geEFplus3: ledger4.summary.correctFULLC >= ledger4.summary.correctEF + 3,
    geINCplus3: ledger4.summary.correctFULLC >= ledger4.summary.correctINCORRECT + 3,
    rigLE16: ledger4.summary.rigPermutedFULLCCorrect <= 16
  };
  const tieraProp = ledger4.summary.correctTIERA / ledger4.summary.n;
  const efPropC = ledger4.summary.correctEF / ledger4.summary.n;
  const incPropC = ledger4.summary.correctINCORRECT / ledger4.summary.n;
  ledger4.summary.donorProps = {TIERA: tieraProp, EF: efPropC, INCORRECT: incPropC, bandTIERA: [0.475, 0.975], bandEF: [0.425, 0.925], bandINCORRECT: [0.350, 0.850]};
  ledger4.gates.bandTIERA = tieraProp >= 0.475 && tieraProp <= 0.975;
  ledger4.gates.bandEF = efPropC >= 0.425 && efPropC <= 0.925;
  ledger4.gates.bandINCORRECT = incPropC >= 0.350 && incPropC <= 0.850;
  ledger4.gates.PASS = Object.keys(ledger4.gates).every(function (k) { return ledger4.gates[k]; });
} else {
  ledger4.gates = {
    totalGE37: ledger4.summary.correctFULLC >= 37,
    noiseGE12of14: ledger4.summary.noiseFULLC >= 12,
    chgWrongGE22of26: ledger4.summary.chgWrongFULLC >= 22,
    geTIERBplus2: ledger4.summary.correctFULLC >= ledger4.summary.correctTIERB + 2,
    geEFplus4: ledger4.summary.correctFULLC >= ledger4.summary.correctEF + 4,
    geINCplus4: ledger4.summary.correctFULLC >= ledger4.summary.correctINCORRECT + 4,
    rigLE29: ledger4.summary.rigPermutedFULLCCorrect <= 29
  };
  ledger4.gates.PASS = Object.keys(ledger4.gates).every(function (k) { return ledger4.gates[k]; });
}
ledger4.sourceHash = djb2(source);
ledger4.canonicalHash = djb2(JSON.stringify(ledger4));
return ledger4;

