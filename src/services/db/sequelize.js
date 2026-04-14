const { Sequelize } = require('sequelize');
const env = require('../../config/env');
const logger = require('../logger/logger');

const sequelize = new Sequelize(
  env.db.name,
  env.db.user,
  env.db.password,
  {
    host: env.db.host,
    port: env.db.port,
    dialect: 'postgres',
    logging: (msg) => logger.debug(msg)
  }
);

async function testDbConnection() {
  await sequelize.authenticate();
  logger.info('PostgreSQL connection established via Sequelize');
}

module.exports = {
  sequelize,
  testDbConnection
};