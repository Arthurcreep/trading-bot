const positionsRepository = require('../../repositories/positions.repository');

async function listOpenPositions() {
  return positionsRepository.findAllOpen();
}

module.exports = listOpenPositions;