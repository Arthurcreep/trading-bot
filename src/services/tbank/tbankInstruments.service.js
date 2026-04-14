const tbankClient = require('./tbankClient');

async function findShareByTicker(ticker) {
  const data = await tbankClient.post(
    '/tinkoff.public.invest.api.contract.v1.InstrumentsService/FindInstrument',
    {
      query: ticker,
      instrumentKind: 'INSTRUMENT_TYPE_SHARE',
      apiTradeAvailableFlag: true
    }
  );

  const instruments = Array.isArray(data.instruments) ? data.instruments : [];

  const exact = instruments.find((item) => item.ticker === ticker);

  return exact || instruments[0] || null;
}

module.exports = {
  findShareByTicker
};