const app = require('./app');
const env = require('./config/env');
const logger = require('./services/logger/logger');
const { testDbConnection } = require('./services/db/sequelize');
const initDb = require('./services/db/initDb');
const { startMarketScheduler, tick } = require('./schedulers/market.scheduler');

async function bootstrap() {
  try {
    await testDbConnection();
    await initDb();

    app.listen(env.port, () => {
      logger.info(`Server started on port ${env.port}`);
    });

    startMarketScheduler();
    logger.info('Autonomous market scheduler started');

    // один стартовый тик при запуске
    await tick();
  } catch (error) {
    logger.error({ err: error }, 'Failed to start application');
    process.exit(1);
  }
}

bootstrap();