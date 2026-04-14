const env = require('../../config/env');
const strategyStatesRepository = require('../../repositories/strategyStates.repository');
const signalEventsRepository = require('../../repositories/signalEvents.repository');
const { findShareByTicker } = require('../../services/tbank/tbankInstruments.service');
const { getCandles } = require('../../services/tbank/tbankMarketData.service');
const { hoursAgo, weeksAgo } = require('../../utils/candles');
const {
  createInitialState,
  evaluateLongSignal
} = require('../../strategies/weeklyBreakoutLong.strategy');

async function processTicker(ticker) {
  const instrument = await findShareByTicker(ticker);

  if (!instrument) {
    throw new Error(`Instrument not found for ticker: ${ticker}`);
  }

  const instrumentId = instrument.uid || instrument.instrumentUid || instrument.figi;

  if (!instrumentId) {
    throw new Error(`Instrument id not found for ticker: ${ticker}`);
  }

  const bars2h = await getCandles({
    instrumentId,
    from: hoursAgo(env.trading.historyBars2h * 2),
    to: new Date(),
    interval: '2h'
  });

  const weeklyBars = await getCandles({
    instrumentId,
    from: weeksAgo(env.trading.historyWeeks),
    to: new Date(),
    interval: '1w'
  });

  if (!bars2h.length) {
    throw new Error(`No 2h candles for ticker: ${ticker}`);
  }

  if (!weeklyBars.length) {
    throw new Error(`No weekly candles for ticker: ${ticker}`);
  }

  const lastBar = bars2h[bars2h.length - 1];

  let stateRecord = await strategyStatesRepository.getByTicker(ticker);
  let state = stateRecord ? stateRecord.state : createInitialState();

  const result = evaluateLongSignal({
    bars: bars2h,
    weeklyBars,
    state,
    config: env.trading
  });

  await strategyStatesRepository.save(ticker, result.state);

  for (const eventType of result.events) {
    await signalEventsRepository.create({
      ticker,
      signal: result.signal,
      eventType,
      payload: {
        instrumentId,
        lastBarTime: lastBar.time,
        lastClose: lastBar.close
      },
      createdAt: new Date()
    });
  }

  return {
    ticker,
    instrumentId,
    signal: result.signal,
    events: result.events,
    state: result.state,
    meta: {
      bars2h: bars2h.length,
      weeklyBars: weeklyBars.length,
      lastBarTime: lastBar.time,
      lastClose: lastBar.close
    }
  };
}

module.exports = processTicker;