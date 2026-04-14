const { sequelize } = require('./sequelize');

require('../../models/Position');
require('../../models/Trade');
require('../../models/StrategyState');
require('../../models/SignalEvent');
require('../../models/ErrorLog');
require('../../models/DecisionLog');
require('../../models/BotRuntime');

async function initDb() {
  await sequelize.sync();
}

module.exports = initDb;