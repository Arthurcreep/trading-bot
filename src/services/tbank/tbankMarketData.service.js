const tbankClient = require('./tbankClient');
const { quotationToNumber } = require('../../utils/mapper');
const { normalizeCandle, toIsoDate } = require('../../utils/candles');

function mapInterval(interval) {
  const mapping = {
    '2h': 'CANDLE_INTERVAL_2_HOUR',
    '1w': 'CANDLE_INTERVAL_WEEK'
  };

  const result = mapping[interval];

  if (!result) {
    throw new Error(`Unsupported candle interval: ${interval}`);
  }

  return result;
}

async function getCandles({ instrumentId, from, to, interval }) {
  const data = await tbankClient.post(
    '/tinkoff.public.invest.api.contract.v1.MarketDataService/GetCandles',
    {
      instrumentId,
      from: toIsoDate(from),
      to: toIsoDate(to),
      interval: mapInterval(interval)
    }
  );

  const candles = Array.isArray(data.candles) ? data.candles : [];

  return candles.map((item, index) =>
    normalizeCandle(
      {
        time: item.time,
        open: quotationToNumber(item.open),
        high: quotationToNumber(item.high),
        low: quotationToNumber(item.low),
        close: quotationToNumber(item.close),
        volume: item.volume,
        isComplete: item.isComplete
      },
      index
    )
  );
}

module.exports = {
  getCandles
};