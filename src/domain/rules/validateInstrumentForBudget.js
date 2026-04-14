const env = require('../../config/env');

function validateInstrumentForBudget(lastPrice) {
  if (Number(lastPrice) > env.trading.budgetPerTradeRub) {
    return {
      ok: false,
      reason: 'PRICE_ABOVE_BUDGET'
    };
  }

  return {
    ok: true,
    reason: null
  };
}

module.exports = validateInstrumentForBudget;