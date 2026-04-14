const tradesRepository = require('../../repositories/trades.repository');

async function listTrades(ticker) {
  if (ticker) {
    return tradesRepository.findByTicker(ticker);
  }

  return tradesRepository.findAll();
}

module.exports = listTrades;