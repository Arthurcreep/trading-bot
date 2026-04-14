const { Pool } = require('pg');
const env = require('../../config/env');
const logger = require('../logger/logger');

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.name,
  user: env.db.user,
  password: env.db.password,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

pool.on('error', (error) => {
  logger.error({ err: error }, 'Unexpected PostgreSQL pool error');
});

async function testDbConnection() {
  const client = await pool.connect();

  try {
    await client.query('SELECT 1 AS ok');
    logger.info('PostgreSQL connection established');
  } finally {
    client.release();
  }
}

async function query(text, params = []) {
  return pool.query(text, params);
}

module.exports = {
  pool,
  query,
  testDbConnection
};