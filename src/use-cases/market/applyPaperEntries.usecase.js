const executeEntry = require('./executeEntry.usecase');

async function applyPaperEntries(decisions, signalResultsMap) {
  const created = [];

  for (const decision of decisions) {
    if (decision.decisionType !== 'ENTRY_ALLOWED') {
      continue;
    }

    const signalResult = signalResultsMap[decision.ticker];
    if (!signalResult || !signalResult.instrumentId) {
      continue;
    }

    const result = await executeEntry({
      decision,
      instrumentId: signalResult.instrumentId
    });

    created.push(result);
  }

  return created;
}

module.exports = applyPaperEntries;