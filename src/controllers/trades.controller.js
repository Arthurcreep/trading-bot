const listTrades = require('../use-cases/trades/listTrades.usecase');

async function getTrades(req, res, next) {
  try {
    const ticker = req.query.ticker
      ? String(req.query.ticker).toUpperCase()
      : null;

    const trades = await listTrades(ticker);

    res.json({
      ok: true,
      count: trades.length,
      data: trades
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTrades
};