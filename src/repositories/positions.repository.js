const Position = require('../models/Position');

async function findAllOpen() {
  return Position.findAll({
    where: { status: 'OPEN' },
    order: [['openedAt', 'DESC']]
  });
}

async function findAll() {
  return Position.findAll({
    order: [['openedAt', 'DESC']]
  });
}

async function findOpenByTicker(ticker) {
  return Position.findOne({
    where: {
      ticker,
      status: 'OPEN'
    }
  });
}

async function findById(id) {
  return Position.findByPk(id);
}

async function create(data) {
  return Position.create(data);
}

async function closeById(id, payload) {
  const position = await Position.findByPk(id);

  if (!position) {
    return null;
  }

  position.exitPrice = payload.exitPrice;
  position.sellCommission = payload.sellCommission;
  position.netReturnPct = payload.netReturnPct;
  position.closedAt = payload.closedAt || new Date();
  position.status = 'CLOSED';

  await position.save();

  return position;
}

module.exports = {
  findAllOpen,
  findAll,
  findOpenByTicker,
  findById,
  create,
  closeById
};