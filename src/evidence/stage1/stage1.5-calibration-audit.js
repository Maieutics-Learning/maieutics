// Run as an async function body with workspace fs, after the original calibration.
// Reproduce the original ledger, verify historical traversal identity, and audit donor support.
const folder = 'src/evidence/stage1/';
const original = await fs.readTextFile(folder + 'stage1.5-calibration.js');
const saved = JSON.parse(await fs.readTextFile(folder + 'stage1.5-calibration.json'));
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const replay = await new AsyncFunction('fs', original)(fs);
if (JSON.stringify(replay) !== JSON.stringify(saved)) throw Error('Original ledger reproduction failed');
const cutoff = original.indexOf('const rounds = 999;');
if (cutoff < 0) throw Error('Calibration source boundary missing');
const context = await new AsyncFunction('fs', original.slice(0, cutoff) + '\nreturn {cohorts,graph,twin,runArm,startNode,djb2,score,mean,buildModel};')(fs);
const {cohorts, graph, twin, runArm, startNode, djb2, score, mean, buildModel} = context;
const official = JSON.parse(await fs.readTextFile(folder + 'stage1-wave1-v4.json'));
const identityRows = official.rows.map(row => {
  const policy = row.arm.replace('Prime', '');
  const salt = {nav: 1, nb: 2, rand: 3}[policy];
  if (!salt) throw Error('Unknown historical policy');
  const isTwin = row.arm.endsWith('Prime');
  const start = isTwin ? twin.perm[startNode(row.seed)] : startNode(row.seed);
  const trace = runArm(row.seed, isTwin ? twin.adj : graph.adj, policy, salt, start, 48);
  const actualHash = djb2(JSON.stringify(trace));
  return {seed: row.seed, arm: row.arm, expectedHash: row.traceHash, actualHash, identical: actualHash === row.traceHash};
});
if (identityRows.some(row => !row.identical)) throw Error('Historical traversal identity failed');
// Arm identities stay hidden. The next calibration seed supplies the donor for each shuffled slot.
// Evaluate only recipient pairs whose two room IDs are represented in the donor evidence.
const donorRows = cohorts.flatMap((recipient, index) => {
  const donor = cohorts[(index + 1) % cohorts.length];
  return recipient.cases.map((item, slot) => {
    const donorCase = donor.cases[slot];
    return {recipientSeed: recipient.seed, donorSeed: donor.seed, slot, item, donorCase};
  });
});
const donorScores = donorRows.map(({recipientSeed, donorSeed, slot, item, donorCase}) => {
  const model = buildModel(donorCase.initial);
  const supported = item.pairs.filter(([v, u]) => model.groups.has(v) && model.groups.has(u));
  const predictions = supported.map(([v, u]) => [v, u, model.groups.get(v) === model.groups.get(u)]);
  return {recipientSeed, donorSeed, slot, recipientPairs: item.pairs.length,
    supportFraction: supported.length / item.pairs.length, ...score(predictions, graph.clusterIds)};
});
const report = {
  scope: 'Post-execution calibration audit. Diagnostic controls and historical identity only.',
  originalCanonicalHash: saved.canonicalHash,
  originalReproducedExactly: true,
  historicalIdentity: {matched: identityRows.filter(row => row.identical).length, total: identityRows.length, rows: identityRows},
  errata: {
    sameGraphDonorMean: 'Original field is the pooled real-case accuracy. It did not measure a donor control.',
    band95: 'Original band uses 60-case pooled means. It is diagnostic and cannot be frozen as a 20-seed per-arm acceptance interval.',
    proposedMeanLossMargin: 'Original margin uses ordinary continuation, with no forced surprise. It does not calibrate H2 noninferiority.'
  },
  sameGraphDifferentSeedCommonSupport: {
    pairing: 'Cyclic next seed, same independently shuffled slot. Donor room IDs retained.',
    support: 'Recipient visited-by-frontier pairs for which both IDs have donor model assignments. Unsupported pairs excluded and counted.',
    caveat: 'Support changes across cases. This is a diagnostic for same-maze information retention, with no preregistered gate or experimental verdict.',
    cases: donorScores.length,
    emptyCases: donorScores.filter(row => !row.pairs).length,
    meanAccuracy: mean(donorScores.filter(row => row.accuracy !== null).map(row => row.accuracy)),
    meanSupportFraction: mean(donorScores.map(row => row.supportFraction)),
    rows: donorScores
  }
};
report.canonicalHash = djb2(JSON.stringify(report));
return report;
