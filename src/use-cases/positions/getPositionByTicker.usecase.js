const positionsRepository = require('../../repositories/positions.repository');

async function getPositionByTicker(ticker) {
  return positionsRepository.findOpenByTicker(ticker);
}

module.exports = getPositionByTicker;