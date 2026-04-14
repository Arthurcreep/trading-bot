const axios = require('axios');
const env = require('../../config/env');
const logger = require('../logger/logger');

async function sendMessage(text) {
  if (!env.telegram.botToken || !env.telegram.chatId) {
    logger.warn('Telegram config is missing, skip sendMessage');
    return;
  }

  const url = `https://api.telegram.org/bot${env.telegram.botToken}/sendMessage`;

  try {
    await axios.post(url, {
      chat_id: env.telegram.chatId,
      text
    });
  } catch (error) {
    logger.error(
      {
        err: error,
        response: error.response?.data || null
      },
      'Failed to send Telegram message'
    );
  }
}

module.exports = {
  sendMessage
};