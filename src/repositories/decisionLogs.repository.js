const DecisionLog = require('../models/DecisionLog');

async function create(data) {
  return DecisionLog.create(data);
}

async function findRecent(limit = 100) {
  return DecisionLog.findAll({
    order: [['createdAt', 'DESC']],
    limit
  });
}

async function clearAll() {
  return DecisionLog.destroy({
    where: {},
    truncate: true
  });
}

module.exports = {
  create,
  findRecent,
  clearAll
};