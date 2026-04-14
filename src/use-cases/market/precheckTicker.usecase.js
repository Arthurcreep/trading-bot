const env = require('../../config/env');

function precheckTicker({ ticker, lastPrice, lastBarTime }) {
  if (!lastBarTime) {
    return {
      ok: false,
      decisionType: 'ENTRY_SKIPPED',
      reason: 'NO_LAST_BAR_TIME',
      payload: { ticker, lastPrice, lastBarTime }
    };
  }

  if (Number(lastPrice) > env.trading.budgetPerTradeRub) {
    return {
      ok: false,
      decisionType: 'ENTRY_SKIPPED',
      reason: 'PRICE_ABOVE_BUDGET',
      payload: { ticker, lastPrice, budget: env.trading.budgetPerTradeRub }
    };
  }

  return {
    ok: true,
    decisionType: null,
    reason: null,
    payload: { ticker, lastPrice, lastBarTime }
  };
}

module.exports = precheckTicker;