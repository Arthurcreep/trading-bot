const cron = require('node-cron');
const logger = require('../services/logger/logger');
const runMarketCycleNow = require('../use-cases/admin/runMarketCycleNow.usecase');
const notifyError = require('../services/telegram/notifyError');
const { getLastClosed2hBarTime } = require('../utils/marketClock');
const {
  getLastProcessedBar,
  setLastProcessedBar,
  acquireCycleLock,
  releaseCycleLock,
  heartbeat,
  markSuccessfulCycle
} = require('../services/runtime/runtime.service');

async function tick() {
  await heartbeat();

  const lastClosedBarTime = getLastClosed2hBarTime(new Date());
  const lastProcessed = await getLastProcessedBar();

  const alreadyProcessed =
    lastProcessed &&
    lastProcessed.barTime &&
    lastProcessed.barTime === lastClosedBarTime;

  if (alreadyProcessed) {
    logger.info(
      { lastClosedBarTime },
      'No new 2h bar yet, skip market cycle'
    );
    return;
  }

  const lockAcquired = await acquireCycleLock();

  if (!lockAcquired) {
    logger.warn('Market cycle lock is already acquired, skip this tick');
    return;
  }

  try {
    logger.info({ lastClosedBarTime }, 'New 2h bar detected, run market cycle');

    const result = await runMarketCycleNow();

    await setLastProcessedBar(lastClosedBarTime);
    await markSuccessfulCycle({
      processed: result.processed,
      failed: result.failed,
      buySignals: result.buySignals,
      paperEntriesCount: result.paperEntriesCount,
      paperExitsCount: result.paperExitsCount
    });

    logger.info(
      {
        lastClosedBarTime,
        processed: result.processed,
        failed: result.failed,
        buySignals: result.buySignals,
        paperEntriesCount: result.paperEntriesCount,
        paperExitsCount: result.paperExitsCount
      },
      'Market cycle finished successfully'
    );
  } catch (error) {
    logger.error({ err: error }, 'Autonomous market cycle failed');
    await notifyError('market_scheduler', error);
  } finally {
    await releaseCycleLock();
  }
}

function startMarketScheduler() {
  cron.schedule('* * * * *', async () => {
    await tick();
  });
}

module.exports = {
  startMarketScheduler,
  tick
};