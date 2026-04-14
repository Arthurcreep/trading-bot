const signalEventsRepository = require('../repositories/signalEvents.repository');

async function getSignals(req, res, next) {
  try {
    const ticker = req.query.ticker
      ? String(req.query.ticker).toUpperCase()
      : null;

    const limit = req.query.limit ? Number(req.query.limit) : 100;

    const data = ticker
      ? await signalEventsRepository.findByTicker(ticker, limit)
      : await signalEventsRepository.findRecent(limit);

    res.json({
      ok: true,
      count: data.length,
      data
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getSignals
};