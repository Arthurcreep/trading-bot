const { sendMessage } = require('./telegram.service');

async function notifyError(scope, error) {
  const text =
    `❌ Error\n` +
    `Scope: ${scope}\n` +
    `Message: ${error.message || 'Unknown error'}`;

  await sendMessage(text);
}

module.exports = notifyError;