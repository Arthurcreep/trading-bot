const BotRuntime = require('../models/BotRuntime');

async function get(key) {
  return BotRuntime.findByPk(key);
}

async function set(key, value) {
  const existing = await BotRuntime.findByPk(key);

  if (existing) {
    existing.value = value;
    existing.updatedAt = new Date();
    await existing.save();
    return existing;
  }

  return BotRuntime.create({
    key,
    value,
    updatedAt: new Date()
  });
}

module.exports = {
  get,
  set
};