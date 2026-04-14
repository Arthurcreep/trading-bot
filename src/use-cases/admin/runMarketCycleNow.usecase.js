const instruments = require('../../config/instruments');
const processTicker = require('../market/processTicker.usecase');
const processEntryCandidates = require('../market/processEntryCandidates.usecase');
const applyPaperEntries = require('../market/applyPaperEntries.usecase');
const applyPaperExits = require('../market/applyPaperExits.usecase');
const decisionLogsRepository = require('../../repositories/decisionLogs.repository');

async function runMarketCycleNow() {
  const results = [];
  const errors = [];

  await decisionLogsRepository.clearAll();

  const paperExits = await applyPaperExits();

  for (const ticker of instruments) {
    try {
      const result = await processTicker(ticker);
      results.push(result);
    } catch (error) {
      errors.push({
        ticker,
        message: error.message
      });
    }
  }

  const signalResultsMap = Object.fromEntries(
    results.map((item) => [item.ticker, item])
  );

  const buySignals = results.filter((item) => item.signal === 'BUY');
  const decisions = await processEntryCandidates(results);
  const paperEntries = await applyPaperEntries(decisions, signalResultsMap);

  return {
    processed: results.length,
    failed: errors.length,
    buySignals: buySignals.length,
    decisionCount: decisions.length,
    paperEntriesCount: paperEntries.length,
    paperExitsCount: paperExits.length,
    results,
    decisions,
    paperEntries,
    paperExits,
    errors
  };
}

module.exports = runMarketCycleNow;