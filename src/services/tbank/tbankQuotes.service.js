const { findShareByTicker } = require('./tbankInstruments.service');
const { getCandles } = require('./tbankMarketData.service');

async function getLastPriceByTicker(ticker) {
  const instrument = await findShareByTicker(ticker);

  if (!instrument) {
    throw new Error(`Instrument not found for ticker: ${ticker}`);
  }

  const instrumentId = instrument.uid || instrument.instrumentUid || instrument.figi;

  if (!instrumentId) {
    throw new Error(`Instrument id not found for ticker: ${ticker}`);
  }

  const candles = await getCandles({
    instrumentId,
    from: new Date(Date.now() - 24 * 60 * 60 * 1000),
    to: new Date(),
    interval: '2h'
  });

  if (!candles.length) {
    throw new Error(`No candles to get last price for ticker: ${ticker}`);
  }

  const lastBar = candles[candles.length - 1];

  return {
    ticker,
    instrumentId,
    lastPrice: Number(lastBar.close),
    lastBarTime: lastBar.time
  };
}

module.exports = {
  getLastPriceByTicker
};