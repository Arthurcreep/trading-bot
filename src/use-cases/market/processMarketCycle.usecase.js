const instruments = require('../../config/instruments');
const processTicker = require('../market/processTicker.usecase');
const processEntryCandidates = require('../market/processEntryCandidates.usecase');

async function runMarketCycleNow() {
  const results = [];
  const errors = [];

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

  const buySignals = results.filter((item) => item.signal === 'BUY');
  const decisions = await processEntryCandidates(results);

  return {
    processed: results.length,
    failed: errors.length,
    buySignals: buySignals.length,
    decisionCount: decisions.length,
    results,
    decisions,
    errors
  };
}

module.exports = runMarketCycleNow;