const SignalEvent = require('../models/SignalEvent');

async function create(data) {
  return SignalEvent.create(data);
}

async function findRecent(limit = 100) {
  return SignalEvent.findAll({
    order: [['createdAt', 'DESC']],
    limit
  });
}

async function findByTicker(ticker, limit = 100) {
  return SignalEvent.findAll({
    where: { ticker },
    order: [['createdAt', 'DESC']],
    limit
  });
}

module.exports = {
  create,
  findRecent,
  findByTicker
};