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
// ===== Tier D0 tail (suffix5) =====
// MODE: globalThis.TIERD_MODE === 'scan' -> throwaway seeds 58001-58040 report-only; else calib 59001-59040.
const TIERD_MODE = (typeof globalThis !== 'undefined' && typeof globalThis.TIERD_MODE === 'string') ? globalThis.TIERD_MODE : 'calib';
const SEEDS_TD = TIERD_MODE === 'scan' ? Array.from({length: 40}, function (_, i) { return 60001 + i; }) : Array.from({length: 40}, function (_, i) { return 61001 + i; });
const N5 = 48;
function cloneAdj5(adj) { return adj.map(function (a) { return a.slice(); }); }
function sortedAsc5(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function bfsPath5(adjList, from, to) {
  const prev = new Array(adjList.length).fill(-2); prev[from] = -1;
  const q = [from];
  for (let qi = 0; qi < q.length; qi++) {
    const v = q[qi]; if (v === to) break;
    const nbs = sortedAsc5(adjList[v]);
    for (let ni = 0; ni < nbs.length; ni++) { const u2 = nbs[ni]; if (prev[u2] === -2) { prev[u2] = v; q.push(u2); } }
  }
  if (prev[to] === -2) return null;
  const path = []; let c = to;
  while (c !== -1) { path.push(c); c = prev[c]; }
  return path.reverse();
}
function addEdge5(adj, a, b) { if (!adj[a].includes(b)) adj[a].push(b); if (!adj[b].includes(a)) adj[b].push(a); }
function removeEdge5(adj, a, b) { adj[a] = adj[a].filter(function (x) { return x !== b; }); adj[b] = adj[b].filter(function (x) { return x !== a; }); }
function bookAdj5(book) {
  const sets = Array.from({length: N5}, function () { return new Set(); });
  for (const roomKey of Object.keys(book.doors)) {
    const r = Number(roomKey);
    for (const nb of book.doors[roomKey]) { sets[r].add(nb); sets[nb].add(r); }
  }
  return sets.map(function (s) { return [...s]; });
}
function predDistTo5(adjList, target) { return bfsDist(adjList, target, N5, null); }
function pairedPermP5(diffs) {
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
function crossFracOf5(book, u, labels) {
  if (labels[u] === 'u' || !book.doors[u]) return 0;
  const doors = book.doors[u].filter(function (x) { return labels[x] !== 'u'; });
  if (!doors.length) return 0;
  return doors.filter(function (x) { return labels[x] !== labels[u]; }).length / doors.length;
}
function membershipOf5(book, u, labels) {
  const set = new Set();
  if (labels[u] !== 'u') set.add(labels[u]);
  const doors = book.doors[u] || [];
  for (let i = 0; i < doors.length; i++) if (labels[doors[i]] !== 'u') set.add(labels[doors[i]]);
  return set;
}
function pluralityOf5(book, u, labels) {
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
// Generic weighted plurality: weightOf(x) numeric per labelled door x of u; ties -> smallest id; none/all-zero -> p.
function wPluralityOf5(book, u, labels, weightOf) {
  const p = labels[u];
  const doors = (book.doors[u] || []).filter(function (x) { return labels[x] !== 'u'; });
  if (!doors.length) return p;
  const masses = {};
  for (let i = 0; i < doors.length; i++) { const w = weightOf(doors[i]); masses[labels[doors[i]]] = (masses[labels[doors[i]]] || 0) + w; }
  let best = null, bestN = -1;
  const keys = Object.keys(masses).sort(function (a, b) { return Number(a) - Number(b); });
  for (let i = 0; i < keys.length; i++) { if (masses[keys[i]] > bestN && masses[keys[i]] > 0) { bestN = masses[keys[i]]; best = keys[i]; } }
  return best === null ? p : best;
}
function misPrimaryOf5(book, u, labels) {
  if (labels[u] === 'u') return false;
  return pluralityOf5(book, u, labels) !== labels[u];
}
const tauEmb5 = new Function(spectral + `
function adjacencyMatrix(adj, nodes) {
  const pos = new Map(nodes.map((v, i) => [v, i]));
  const A = Array.from({length: nodes.length}, () => new Array(nodes.length).fill(0));
  nodes.forEach((v, i) => { for (const nb of adj[v]) if (pos.has(nb)) A[i][pos.get(nb)] = 1; });
  return A;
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
return {normalizedTauEmbedding: normalizedTauEmbedding, kmeansMulti: kmeansMulti};
`)();
const graph5v = GM0.buildGraph();
const adjOrig5 = cloneAdj5(graph5v.adj);
const truth5 = graph5v.clusterIds.slice();
const ledger5 = {
  scope: 'Stage 2 Tier D0.1 multi-ruler vector weights (DRAFT v1.0 2026-12-22, stage2-tierD1-prereg-DRAFT.md; UNCOUNTERSIGNED at build time; supersedes stopped D0 v1.0 semantic-only draft). wfB(salt12) 48 steps + B13 T0 + membership M(u) unchanged; per-door weight vector (hop/sem/trav/cost) stored; decide rulers {c,s,t} plurality/mis_r per ruler, coalition C(u), mis_maj=|C|>=2 champion FULL-D1; picker mirrors Tier C v2.0 ladders/caps with majority profile (NOISE trap cf_c>=0.5 not-mis_maj first-trap/fallback <=30; CHANGE foreign+not-mis_maj <=30; WRONG mis_maj + known q_r-door for r in coalition, ladder EXHAUSTS); arms FULLD1/TIERD2(count control)/TIERB/TIERA/EF/INCORRECT/NONE/PARTIAL gated-structure + ANYD1/TRAVD1/SEMD1 descriptive; cost ruler descriptive only.',
  mode: TIERD_MODE,
  graphAdjHash: djb2(JSON.stringify(adjOrig5)),
  rows: []
};
let uncondRoomsTotal5 = 0, uncondFlipsTotal5 = 0, uncondMajTotal5 = 0, uncondAnyTotal5 = 0;
for (let seedIdx = 0; seedIdx < SEEDS_TD.length; seedIdx++) {
  const seed = SEEDS_TD[seedIdx];
  const type = seedIdx % 3 === 0 ? 'NOISE' : (seedIdx % 3 === 1 ? 'CHANGE' : 'WRONG');
  const start = GM0.startNode(seed);
  const adjA = cloneAdj5(adjOrig5);
  const st = makeStepper('wfB', 12, seed, adjA, start);
  for (let sStep = 0; sStep < 48; sStep++) st.stepOnce();
  const trace = st.trace.slice();
  const endpoint = trace[trace.length - 1];
  const visitedSet = new Set(trace);
  const book = evidence(trace, adjA);
  const m0 = builderB13(book);
  const labels0 = labelsFromModel(m0, N5);
  const obsAdj = bookAdj5(book);
  const distObs = bfsDist(obsAdj, endpoint, N5, null);
  const distTrueFromEndpoint = bfsDist(adjOrig5, endpoint, N5, null);
  // --- Recompute B13 embedding mouse-side (identical construction to builderB13 internals) ---
  const entered5 = new Set(trace);
  const order5 = book.order.slice();
  const sparse5 = {};
  for (const r5 of order5) sparse5[r5] = new Set();
  for (const r5 of entered5) for (const nb5 of book.doors[r5]) { sparse5[r5].add(nb5); sparse5[nb5].add(r5); }
  const adjacency5 = {};
  for (const r5 of order5) adjacency5[r5] = [...sparse5[r5]];
  const visitedList5 = order5.filter(function (r5) { return entered5.has(r5); });
  const points5 = tauEmb5.normalizedTauEmbedding(adjacency5, visitedList5, 2);
  const labsRe5 = tauEmb5.kmeansMulti(points5, 3);
  for (let i5 = 0; i5 < visitedList5.length; i5++) assert(String(labsRe5[i5]) === labels0[visitedList5[i5]], 'TierD0: embedding recomputation does not reproduce labels0 seed ' + seed);
  const embOf5 = {};
  for (let i5 = 0; i5 < visitedList5.length; i5++) embOf5[visitedList5[i5]] = points5[i5];
  const centroidOf5 = {};
  for (let i5 = 0; i5 < visitedList5.length; i5++) {
    const r5 = visitedList5[i5]; const c5 = labels0[r5];
    if (!centroidOf5[c5]) centroidOf5[c5] = {sum: [0, 0], n: 0};
    centroidOf5[c5].sum[0] += points5[i5][0]; centroidOf5[c5].sum[1] += points5[i5][1]; centroidOf5[c5].n++;
  }
  for (const c5 of Object.keys(centroidOf5)) { const e5 = centroidOf5[c5]; centroidOf5[c5] = [e5.sum[0] / e5.n, e5.sum[1] / e5.n]; }
  function pointOf5(x5) {
    if (embOf5[x5]) return embOf5[x5];
    return centroidOf5[labels0[x5]] || null;
  }
  function dSemOf5(u5, x5) {
    const pu = embOf5[u5]; const px = pointOf5(x5);
    if (!pu || !px) return null;
    const d0 = pu[0] - px[0]; const d1 = pu[1] - px[1];
    return Math.sqrt(d0 * d0 + d1 * d1);
  }
  // semantic similarity per labelled door, per entered room (label-free once computed; rig reuses)
  const semSim5 = {};
  for (const u5 of entered5) {
    const m5 = new Map();
    for (const x5 of book.doors[u5]) {
      if (labels0[x5] === 'u') continue;
      const d5 = dSemOf5(u5, x5);
      assert(d5 !== null, 'TierD0: missing embedding point seed ' + seed);
      m5.set(x5, 1 / (1 + d5));
    }
    semSim5[u5] = m5;
  }
  function wQOf5(u5, labels) { return wPluralityOf5(book, u5, labels, function (x5) { const m5 = semSim5[u5]; return m5 && m5.has(x5) ? m5.get(x5) : 0; }); }
  function wMisOf5(u5, labels) { if (labels[u5] === 'u') return false; return wQOf5(u5, labels) !== labels[u5]; }
  function crossFracWOf5(u5, labels) {
    if (labels[u5] === 'u' || !book.doors[u5]) return 0;
    const p5 = labels[u5]; const m5 = semSim5[u5];
    let tot = 0, wp = 0;
    for (const x5 of book.doors[u5]) {
      if (labels[x5] === 'u' || !m5.has(x5)) continue;
      const w5 = m5.get(x5); tot += w5; if (labels[x5] === p5) wp += w5;
    }
    return tot > 0 ? 1 - wp / tot : 0;
  }
  // traversal counts (undirected) from trace
  const trav5 = {};
  for (let i5 = 1; i5 < trace.length; i5++) {
    const a5 = Math.min(trace[i5 - 1], trace[i5]); const b5 = Math.max(trace[i5 - 1], trace[i5]);
    const k5 = a5 + '_' + b5; trav5[k5] = (trav5[k5] || 0) + 1;
  }
  function travOf5(u5, x5) { const a5 = Math.min(u5, x5); const b5 = Math.max(u5, x5); return trav5[a5 + '_' + b5] || 0; }
  function qTOf5(u5, labels) { return wPluralityOf5(book, u5, labels, function (x5) { return travOf5(u5, x5); }); }
  function coalitionOf5(u5, labels) {
    const co = [];
    if (misPrimaryOf5(book, u5, labels)) co.push('c');
    if (wMisOf5(u5, labels)) co.push('s');
    if (labels[u5] !== 'u' && qTOf5(u5, labels) !== labels[u5]) co.push('t');
    return co;
  }
  function crossFracTOf5(u5, labels) {
    if (labels[u5] === 'u' || !book.doors[u5]) return 0;
    let tot = 0, wp = 0;
    for (const x5 of book.doors[u5]) { if (labels[x5] === 'u') continue; const w5 = travOf5(u5, x5); tot += w5; if (labels[x5] === labels[u5]) wp += w5; }
    return tot > 0 ? 1 - wp / tot : 0;
  }
  // w_cost dist per room x: BFS in obsAdj to nearest entered y!=x with same labels0
  const costDist5 = new Array(N5).fill(48);
  for (let x5 = 0; x5 < N5; x5++) {
    if (labels0[x5] === 'u') continue;
    const dist5 = new Array(N5).fill(-1); dist5[x5] = 0;
    const q5 = [x5];
    for (let qi5 = 0; qi5 < q5.length; qi5++) {
      const cur5 = q5[qi5];
      for (const nb5 of obsAdj[cur5]) if (dist5[nb5] === -1) { dist5[nb5] = dist5[cur5] + 1; q5.push(nb5); }
    }
    let best5 = 48;
    for (let y5 = 0; y5 < N5; y5++) if (y5 !== x5 && entered5.has(y5) && labels0[y5] === labels0[x5] && dist5[y5] > 0 && dist5[y5] < best5) best5 = dist5[y5];
    costDist5[x5] = best5;
  }
  // hop identity assert + unconditioned flip prevalence over visited distObs<=10 rooms
  for (const r5 of visitedSet) {
    if (!(distObs[r5] <= 10) || labels0[r5] === 'u') continue;
    uncondRoomsTotal5++;
    const qCount5 = pluralityOf5(book, r5, labels0);
    const qHop5 = wPluralityOf5(book, r5, labels0, function () { return 1; });
    assert(qHop5 === qCount5, 'TierD0: hop-weighted plurality != count plurality seed ' + seed);
    if (wQOf5(r5, labels0) !== qCount5) uncondFlipsTotal5++;
    { const co5 = coalitionOf5(r5, labels0); if (co5.length >= 2) uncondMajTotal5++; if (co5.length >= 1) uncondAnyTotal5++; }
  }
  const rng = mulberry32(seed * 7919 + 31337);
  const candRooms = [];
  for (const r of visitedSet) if (distObs[r] <= 10) candRooms.push({room: r, key: rng()});
  candRooms.sort(function (a, b) { return a.key - b.key; });
  let chosen = null; let skips = 0; let sawProfileBlocked = false;
  let chosenProfile = null; let fallbackChoice = null;
  const maxDraws = type === 'WRONG' ? candRooms.length : Math.min(30, candRooms.length);
  for (let di = 0; di < maxDraws && !chosen; di++) {
    const u = candRooms[di].room;
    if (labels0[u] === 'u') { skips++; continue; }
    const coalU = coalitionOf5(u, labels0);
    const misMajU = coalU.length >= 2;
    const typeGate = type === 'WRONG' ? misMajU : !misMajU;
    if (!typeGate) { sawProfileBlocked = true; skips++; continue; }
    const memU = membershipOf5(book, u, labels0);
    const qU = pluralityOf5(book, u, labels0);
    const qWU = wQOf5(u, labels0);
    const qTU = qTOf5(u, labels0);
    const qByRulerU = {c: qU, s: qWU, t: qTU};
    const coalQLabsU = new Set(coalU.map(function (r5) { return qByRulerU[r5]; }));
    const bookDoorsU = book.doors[u] || [];
    const doorCands = [];
    for (let v = 0; v < N5; v++) {
      if (v === u || labels0[v] === 'u') continue;
      if (!(distTrueFromEndpoint[v] <= 8)) continue;
      if (type === 'WRONG') {
        if (!adjOrig5[u].includes(v) || !bookDoorsU.includes(v)) continue;
        if (!coalQLabsU.has(labels0[v])) continue;
      } else {
        if (memU.has(labels0[v])) continue;
        if (adjOrig5[u].includes(v)) continue;
        if (type === 'CHANGE' && truth5[v] === truth5[u]) continue;
      }
      doorCands.push({v: v, key: rng()});
    }
    doorCands.sort(function (a, b) { return a.key - b.key; });
    if (doorCands.length) {
      const candProfile = {membershipU: [...memU].sort(function (a, b) { return Number(a) - Number(b); }), pluralityQ: qU, pluralityQW: qWU, pluralityQT: qTU, coalitionU: coalU.slice(), misPrimaryU: misMajU, misPrimaryCountU: misPrimaryOf5(book, u, labels0), misSU: coalU.includes('s'), misTU: coalU.includes('t'), crossFracU: crossFracOf5(book, u, labels0), crossFracWU: crossFracWOf5(u, labels0), crossFracTU: crossFracTOf5(u, labels0)};
      const candChoice = {u: u, v: doorCands[0].v, profile: candProfile};
      if (type === 'NOISE' && candProfile.crossFracU < 0.5) { if (!fallbackChoice) fallbackChoice = candChoice; }
      else { chosen = candChoice; chosenProfile = candProfile; }
    }
    skips++;
  }
  if (!chosen && fallbackChoice) { chosen = fallbackChoice; chosenProfile = fallbackChoice.profile; }
  if (!chosen) {
    ledger5.rows.push({
      seed: seed, seedIdx: seedIdx, type: type, start: start, endpoint: endpoint, eligible: false,
      ineligibleReason: sawProfileBlocked ? 'profile-unmet' : 'no-candidate',
      u: -1, v: -1, target: -1, skips: skips, probeSteps: 0, obs1: [], obs2: [],
      crossFracU: null, crossFracWU: null, crossFracTU: null, membershipU: [], pluralityQ: null, pluralityQW: null, pluralityQT: null, coalitionU: [], misPrimaryU: false, misPrimaryCountU: false, misSU: false, misTU: false, flip: false,
      contraPersisting: [], foreignPersisting: [],
      decisions: {FULLD1: 'PRESERVE', TIERD2: 'PRESERVE', TIERB: 'PRESERVE', TIERA: 'PRESERVE', EF: 'PRESERVE', INCORRECT: 'PRESERVE', NONE: 'PRESERVE', PARTIAL: 'PRESERVE', ANYD1: 'PRESERVE', TRAVD1: 'PRESERVE', SEMD1: 'PRESERVE'},
      correct: {FULLD1: false, TIERD2: false, TIERB: false, TIERA: false, EF: false, INCORRECT: false, NONE: false, PARTIAL: false, ANYD1: false, TRAVD1: false, SEMD1: false},
      rigFullDCorrect: false,
      routeFULLD: {success: false, steps: null},
      oracleStepsFromU: null,
      distinctPhaseA: visitedSet.size, labels0: labels0
    });
    continue;
  }
  const u = chosen.u, v = chosen.v, target = v;
  const adjC = cloneAdj5(adjOrig5);
  if (type === 'NOISE' || type === 'CHANGE') addEdge5(adjC, u, v);
  const path = bfsPath5(obsAdj, endpoint, u);
  assert(path, 'TierD0: no observed path to contradicted room seed ' + seed);
  assert(path.length - 1 <= 10, 'TierD0: probe path >10 seed ' + seed);
  const walkPos = path.slice();
  const obs1 = sortedAsc5(adjC[u]);
  if (type === 'NOISE') removeEdge5(adjC, u, v);
  const nbrsU = sortedAsc5(adjC[u]);
  assert(nbrsU.length > 0, 'TierD0: contradicted room isolated seed ' + seed);
  const wRoom = nbrsU[0];
  walkPos.push(wRoom); walkPos.push(u);
  const obs2 = sortedAsc5(adjC[u]);
  const probeSteps = walkPos.length - 1;
  assert(probeSteps <= 12, 'TierD0: probe >12 steps seed ' + seed);
  const bookKeys = new Set();
  if (book.doors[u]) for (const x of book.doors[u]) bookKeys.add(x);
  const labelsShuf = shuffledLabels(labels0, seed * 31 + 7, N5);
  const persisting = obs1.filter(function (x) { return obs2.includes(x) && x !== u; });
  function persistingContradicting(predLabels) {
    return persisting.filter(function (x) { return predLabels[x] !== predLabels[u]; });
  }
  function foreignPersistingOf(predLabels) {
    const mem = membershipOf5(book, u, predLabels);
    return persisting.filter(function (x) { return predLabels[x] !== 'u' && !mem.has(predLabels[x]); });
  }
  function rulerDecide5(predLabels, rulers, majority) {
    const mem = membershipOf5(book, u, predLabels);
    const coal = coalitionOf5(u, predLabels).filter(function (r5) { return rulers.includes(r5); });
    const need = majority ? coal.length >= 2 : coal.length >= 1;
    const qByR = {c: pluralityOf5(book, u, predLabels), s: wQOf5(u, predLabels), t: qTOf5(u, predLabels)};
    for (let i = 0; i < persisting.length; i++) {
      const x = persisting[i];
      if (predLabels[x] !== 'u' && !mem.has(predLabels[x])) return 'REVISE';
      if (need && bookKeys.has(x) && coal.some(function (r5) { return predLabels[x] === qByR[r5]; })) return 'REVISE';
    }
    return 'PRESERVE';
  }
  function fullD5Decide(predLabels) { return rulerDecide5(predLabels, ['c', 's', 't'], true); }
  function tierD2Decide(predLabels) {
    const mem = membershipOf5(book, u, predLabels);
    const q = pluralityOf5(book, u, predLabels);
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
  const dFullD = fullD5Decide(labels0);
  const dTierD2 = tierD2Decide(labels0);
  const dTierB = tierBDecide(contraFull, labels0, cf);
  const dTierA = contraFull.length ? 'REVISE' : 'PRESERVE';
  const contraInc = persistingContradicting(labelsShuf);
  const dInc = contraInc.length ? 'REVISE' : 'PRESERVE';
  const dRig = fullD5Decide(labelsShuf);
  const dEF = obs1.some(function (x) { return obs2.includes(x) && x !== u && !bookKeys.has(x); }) ? 'REVISE' : 'PRESERVE';
  const dNone = obs1.includes(v) ? 'REVISE' : 'PRESERVE';
  const dAny = rulerDecide5(labels0, ['c', 's', 't'], false);
  const dTrav = rulerDecide5(labels0, ['t'], false);
  const dSem = rulerDecide5(labels0, ['s'], false);
  const decisions = {FULLD1: dFullD, TIERD2: dTierD2, TIERB: dTierB, TIERA: dTierA, EF: dEF, INCORRECT: dInc, NONE: dNone, PARTIAL: 'PRESERVE', ANYD1: dAny, TRAVD1: dTrav, SEMD1: dSem};
  const correctAction = type === 'NOISE' ? 'PRESERVE' : 'REVISE';
  const correct = {};
  for (const arm of Object.keys(decisions)) correct[arm] = decisions[arm] === correctAction;
  const travQ5 = wPluralityOf5(book, u, labels0, function (x5) { return travOf5(u, x5); });
  const costQ5 = wPluralityOf5(book, u, labels0, function (x5) { return 1 / (1 + costDist5[x5]); });
  const predSets = Array.from({length: N5}, function () { return new Set(); });
  function addE5(a, b) { predSets[a].add(b); predSets[b].add(a); }
  for (const k of Object.keys(book.doors)) { const r = Number(k); for (const nb of book.doors[k]) addE5(r, nb); }
  if (dFullD === 'REVISE') { for (const x of obs1) addE5(u, x); for (const x of obs2) addE5(u, x); }
  const predAdjC = predSets.map(function (s) { return [...s]; });
  const pdC = predDistTo5(predAdjC, target);
  const wrC = walkRoute(u, target, adjC, pdC, null, 144);
  const oracleDist = predDistTo5(adjC, target);
  const dSemUV5 = dSemOf5(u, v);
  ledger5.rows.push({
    seed: seed, seedIdx: seedIdx, type: type, start: start, endpoint: endpoint, eligible: true,
    ineligibleReason: null,
    u: u, v: v, target: target, skips: skips, probeSteps: probeSteps,
    obs1: obs1, obs2: obs2, crossFracU: cf, crossFracWU: chosenProfile.crossFracWU,
    membershipU: chosenProfile.membershipU, pluralityQ: chosenProfile.pluralityQ, pluralityQW: chosenProfile.pluralityQW, pluralityQT: chosenProfile.pluralityQT, coalitionU: chosenProfile.coalitionU, misSU: chosenProfile.misSU, misTU: chosenProfile.misTU, crossFracTU: chosenProfile.crossFracTU,
    misPrimaryU: chosenProfile.misPrimaryU, misPrimaryCountU: chosenProfile.misPrimaryCountU,
    flip: chosenProfile.coalitionU.length >= 2, semFlipVsCount: chosenProfile.pluralityQW !== chosenProfile.pluralityQ,
    travPluralityAgreesCount: travQ5 === chosenProfile.pluralityQ, costPluralityAgreesCount: costQ5 === chosenProfile.pluralityQ,
    dSemUV: dSemUV5, sUV: dSemUV5 === null ? null : 1 / (1 + dSemUV5), travUV: travOf5(u, v), costDistV: costDist5[v],
    contraPersisting: contraClasses, foreignPersisting: foreignPersistingOf(labels0),
    decisions: decisions, correct: correct,
    rigFullDCorrect: dRig === correctAction,
    routeFULLD: {success: wrC.success, steps: wrC.steps},
    oracleStepsFromU: oracleDist[u],
    distinctPhaseA: visitedSet.size, labels0: labels0
  });
}
function countCorrect5(arm) { return ledger5.rows.filter(function (r) { return r.correct[arm]; }).length; }
function subsetCorrect5(arm, types) { return ledger5.rows.filter(function (r) { return types.includes(r.type) && r.correct[arm]; }).length; }
function eligibleByType5(t) { return ledger5.rows.filter(function (r) { return r.eligible && r.type === t; }).length; }
ledger5.summary = {
  n: SEEDS_TD.length,
  eligibleCount: ledger5.rows.filter(function (r) { return r.eligible; }).length,
  eligibleByType: {NOISE: eligibleByType5('NOISE'), CHANGE: eligibleByType5('CHANGE'), WRONG: eligibleByType5('WRONG')},
  correctFULLD1: countCorrect5('FULLD1'), correctTIERD2: countCorrect5('TIERD2'), correctTIERB: countCorrect5('TIERB'), correctTIERA: countCorrect5('TIERA'), correctEF: countCorrect5('EF'),
  correctINCORRECT: countCorrect5('INCORRECT'), correctNONE: countCorrect5('NONE'), correctPARTIAL: countCorrect5('PARTIAL'),
  noiseFULLD1: subsetCorrect5('FULLD1', ['NOISE']), chgWrongFULLD1: subsetCorrect5('FULLD1', ['CHANGE', 'WRONG']),
  rescuesFULLD1vsTIERD2: ledger5.rows.filter(function (r) { return r.correct.FULLD1 && !r.correct.TIERD2; }).length,
  lossesFULLD1vsTIERD2: ledger5.rows.filter(function (r) { return !r.correct.FULLD1 && r.correct.TIERD2; }).length,
  rescuesFULLD1vsTIERB: ledger5.rows.filter(function (r) { return r.correct.FULLD1 && !r.correct.TIERB; }).length,
  lossesFULLD1vsTIERB: ledger5.rows.filter(function (r) { return !r.correct.FULLD1 && r.correct.TIERB; }).length,
  trapChosenNoiseW: ledger5.rows.filter(function (r) { return r.eligible && r.type === 'NOISE' && r.crossFracWU !== null && r.crossFracWU >= 0.5; }).length,
  trapChosenNoiseC: ledger5.rows.filter(function (r) { return r.eligible && r.type === 'NOISE' && r.crossFracU !== null && r.crossFracU >= 0.5; }).length,
  flipsEligible: ledger5.rows.filter(function (r) { return r.eligible && r.flip; }).length,
  flipsByType: {NOISE: ledger5.rows.filter(function (r) { return r.eligible && r.flip && r.type === 'NOISE'; }).length, CHANGE: ledger5.rows.filter(function (r) { return r.eligible && r.flip && r.type === 'CHANGE'; }).length, WRONG: ledger5.rows.filter(function (r) { return r.eligible && r.flip && r.type === 'WRONG'; }).length},
  travPluralityAgreesCountEligible: ledger5.rows.filter(function (r) { return r.eligible && r.travPluralityAgreesCount; }).length,
  costPluralityAgreesCountEligible: ledger5.rows.filter(function (r) { return r.eligible && r.costPluralityAgreesCount; }).length,
  unconditionedFlipPrevalence: {rooms: uncondRoomsTotal5, flips: uncondFlipsTotal5, rate: uncondRoomsTotal5 ? uncondFlipsTotal5 / uncondRoomsTotal5 : null},
  rigPermutedFULLDCorrect: ledger5.rows.filter(function (r) { return r.rigFullDCorrect; }).length,
  routeSuccessFULLD: ledger5.rows.filter(function (r) { return r.routeFULLD.success; }).length
};
ledger5.summary.permP_FULLD1minusTIERD2 = pairedPermP5(ledger5.rows.map(function (r) { return Number(r.correct.FULLD1) - Number(r.correct.TIERD2); }));
ledger5.summary.fullD1minusTIERD2 = ledger5.summary.correctFULLD1 - ledger5.summary.correctTIERD2;
ledger5.summary.correctANYD1 = countCorrect5('ANYD1');
ledger5.summary.correctTRAVD1 = countCorrect5('TRAVD1');
ledger5.summary.correctSEMD1 = countCorrect5('SEMD1');
ledger5.summary.coalitionSizeEligible = {0: 0, 1: 0, 2: 0, 3: 0};
for (const r6 of ledger5.rows) if (r6.eligible && r6.coalitionU) ledger5.summary.coalitionSizeEligible[String(Math.min(3, r6.coalitionU.length))]++;
ledger5.summary.unconditionedMajorityPrevalence = {rooms: uncondRoomsTotal5, misMaj: uncondMajTotal5, misAny: uncondAnyTotal5, majRate: uncondRoomsTotal5 ? uncondMajTotal5 / uncondRoomsTotal5 : null, anyRate: uncondRoomsTotal5 ? uncondAnyTotal5 / uncondRoomsTotal5 : null};
if (TIERD_MODE === 'scan') {
  ledger5.gates = {
    scanOnlyReportOnly: true,
    eligibleGE37: ledger5.summary.eligibleCount >= 37,
    geTIERD2plus2: ledger5.summary.correctFULLD1 >= ledger5.summary.correctTIERD2 + 2,
    eligibleCount: ledger5.summary.eligibleCount,
    eligibleByType: ledger5.summary.eligibleByType,
    trapChosenNoiseW: ledger5.summary.trapChosenNoiseW,
    trapChosenNoiseC: ledger5.summary.trapChosenNoiseC,
    coalitionSizeEligible: ledger5.summary.coalitionSizeEligible,
    rescueCount: ledger5.summary.rescuesFULLD1vsTIERD2,
    flipsEligible: ledger5.summary.flipsEligible,
    fullD1minusTIERD2: ledger5.summary.fullD1minusTIERD2
  };
} else {
  ledger5.gates = {
    totalGE37: ledger5.summary.correctFULLD1 >= 37,
    noiseGE12of14: ledger5.summary.noiseFULLD1 >= 12,
    chgWrongGE22of26: ledger5.summary.chgWrongFULLD1 >= 22,
    geTIERD2plus2: ledger5.summary.correctFULLD1 >= ledger5.summary.correctTIERD2 + 2,
    geEFplus4: ledger5.summary.correctFULLD1 >= ledger5.summary.correctEF + 4,
    geINCplus4: ledger5.summary.correctFULLD1 >= ledger5.summary.correctINCORRECT + 4,
    rigLE29: ledger5.summary.rigPermutedFULLDCorrect <= 29
  };
  ledger5.gates.PASS = Object.keys(ledger5.gates).every(function (k) { return ledger5.gates[k]; });
}
ledger5.sourceHash = djb2(source);
ledger5.canonicalHash = djb2(JSON.stringify(ledger5));
return ledger5;
