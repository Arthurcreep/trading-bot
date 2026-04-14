const dotenv = require('dotenv');

dotenv.config({ override: true });

function required(name) {
  const value = process.env[name];

  if (!value || String(value).trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  appName: process.env.APP_NAME || 'trading-bot',

  db: {
    host: required('DB_HOST'),
    port: Number(process.env.DB_PORT || 5432),
    name: required('DB_NAME'),
    user: required('DB_USER'),
    password: required('DB_PASSWORD')
  },

  tbank: {
    token: required('TBANK_TOKEN'),
    accountId: required('TBANK_ACCOUNT_ID'),
    baseUrl: process.env.TBANK_BASE_URL || 'https://invest-public-api.tinkoff.ru/rest'
  },

  telegram: {
    botToken: required('TELEGRAM_BOT_TOKEN'),
    chatId: required('TELEGRAM_CHAT_ID')
  },

  execution: {
    mode: process.env.EXECUTION_MODE || 'paper',
    buyLots: Number(process.env.BUY_LOTS || 1),
    sellLots: Number(process.env.SELL_LOTS || 1)
  },

  trading: {
    timeframe: '2h',
    budgetPerTradeRub: 5000,
    takeProfitNetPercent: 1.5,
    useVolumeFilter: true,
    volumeLen: 20,
    breakoutBufferPct: 0.10,
    retestTolerancePct: 0.20,
    invalidationPct: 0.30,
    maxBarsToRetest: 10,
    maxBarsToConfirm: 4,
    confirmationMode: 'Structure',
    retestMode: 'Wick Or Close Zone',
    historyBars2h: 120,
    historyWeeks: 20
  }
};