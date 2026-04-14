const Trade = require('../models/Trade');

async function findAll() {
  return Trade.findAll({
    order: [['created_at', 'DESC']]
  });
}

async function findByTicker(ticker) {
  return Trade.findAll({
    where: { ticker },
    order: [['created_at', 'DESC']]
  });
}

async function create(data) {
  return Trade.create(data);
}

module.exports = {
  findAll,
  findByTicker,
  create
};