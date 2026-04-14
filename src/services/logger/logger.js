const pino = require('pino');
const env = require('../../config/env');

const transport =
  env.nodeEnv === 'development'
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname'
        }
      }
    : undefined;

const logger = transport
  ? pino({ level: process.env.LOG_LEVEL || 'info' }, pino.transport(transport))
  : pino({ level: process.env.LOG_LEVEL || 'info' });

module.exports = logger;