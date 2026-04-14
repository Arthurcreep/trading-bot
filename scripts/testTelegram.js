const { sendMessage } = require('../src/services/telegram/telegram.service');

(async () => {
  await sendMessage('✅ Telegram test from trading-bot');
  process.exit(0);
})();