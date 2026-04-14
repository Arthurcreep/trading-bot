const processTickerUseCase = require('../use-cases/market/processTicker.usecase');
const runMarketCycleNow = require('../use-cases/admin/runMarketCycleNow.usecase');

async function ping(req, res, next) {
  try {
    res.json({
      ok: true,
      scope: 'admin',
      action: 'ping',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
}

async function runMarketCycle(req, res, next) {
  try {
    const result = await runMarketCycleNow();

    res.json({
      ok: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
}

async function processTicker(req, res, next) {
  try {
    const ticker = String(req.params.ticker).toUpperCase();
    const result = await processTickerUseCase(ticker);

    res.json({
      ok: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  ping,
  runMarketCycle,
  processTicker
};