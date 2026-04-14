const StrategyState = require('../models/StrategyState');

async function getByTicker(ticker) {
  return StrategyState.findByPk(ticker);
}

async function save(ticker, state) {
  const existing = await StrategyState.findByPk(ticker);

  if (existing) {
    existing.state = state;
    existing.updatedAt = new Date();
    await existing.save();
    return existing;
  }

  return StrategyState.create({
    ticker,
    state,
    updatedAt: new Date()
  });
}

module.exports = {
  getByTicker,
  save
};