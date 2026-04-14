const botRuntimeRepository = require('../repositories/botRuntime.repository');

async function getRuntime(req, res, next) {
  try {
    const keys = [
      'last_processed_2h_bar',
      'market_cycle_lock',
      'heartbeat',
      'last_successful_cycle'
    ];

    const data = {};

    for (const key of keys) {
      const record = await botRuntimeRepository.get(key);
      data[key] = record ? record.value : null;
    }

    res.json({
      ok: true,
      data
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getRuntime
};