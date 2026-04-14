const botRuntimeRepository = require('../../repositories/botRuntime.repository');

const KEYS = {
  LAST_PROCESSED_2H_BAR: 'last_processed_2h_bar',
  MARKET_CYCLE_LOCK: 'market_cycle_lock',
  HEARTBEAT: 'heartbeat',
  LAST_SUCCESSFUL_CYCLE: 'last_successful_cycle'
};

async function getLastProcessedBar() {
  const record = await botRuntimeRepository.get(KEYS.LAST_PROCESSED_2H_BAR);
  return record ? record.value : null;
}

async function setLastProcessedBar(barTime) {
  return botRuntimeRepository.set(KEYS.LAST_PROCESSED_2H_BAR, {
    barTime
  });
}

async function getCycleLock() {
  const record = await botRuntimeRepository.get(KEYS.MARKET_CYCLE_LOCK);
  return record ? record.value : null;
}

async function acquireCycleLock() {
  const current = await getCycleLock();

  if (current && current.isLocked) {
    return false;
  }

  await botRuntimeRepository.set(KEYS.MARKET_CYCLE_LOCK, {
    isLocked: true,
    lockedAt: new Date().toISOString()
  });

  return true;
}

async function releaseCycleLock() {
  return botRuntimeRepository.set(KEYS.MARKET_CYCLE_LOCK, {
    isLocked: false,
    lockedAt: null
  });
}

async function heartbeat() {
  return botRuntimeRepository.set(KEYS.HEARTBEAT, {
    at: new Date().toISOString()
  });
}

async function markSuccessfulCycle(summary = {}) {
  return botRuntimeRepository.set(KEYS.LAST_SUCCESSFUL_CYCLE, {
    at: new Date().toISOString(),
    summary
  });
}

module.exports = {
  getLastProcessedBar,
  setLastProcessedBar,
  acquireCycleLock,
  releaseCycleLock,
  heartbeat,
  markSuccessfulCycle
};