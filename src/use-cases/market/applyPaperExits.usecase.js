const env = require('../../config/env');
const positionsRepository = require('../../repositories/positions.repository');
const calcNetReturnPct = require('../../domain/rules/calcNetReturnPct');
const { getLastPriceByTicker } = require('../../services/tbank/tbankQuotes.service');
const executeExit = require('./executeExit.usecase');

async function applyPaperExits() {
  const openPositions = await positionsRepository.findAllOpen();
  const closed = [];

  for (const position of openPositions) {
    const quote = await getLastPriceByTicker(position.ticker);

    const sellCommission = 0;
    const netReturnPct = calcNetReturnPct({
      entryPrice: position.entryPrice,
      currentPrice: quote.lastPrice,
      quantity: position.quantity,
      buyCommission: position.buyCommission || 0,
      sellCommission
    });

    if (netReturnPct < env.trading.takeProfitNetPercent) {
      continue;
    }

    const result = await executeExit({
      position,
      currentPrice: quote.lastPrice,
      netReturnPct
    });

    closed.push(result);
  }

  return closed;
}

module.exports = applyPaperExits;