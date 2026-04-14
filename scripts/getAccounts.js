const axios = require('axios');
require('dotenv').config({ override: true });

async function main() {
  const token = process.env.TBANK_TOKEN;
  const baseUrl =
    process.env.TBANK_BASE_URL || 'https://invest-public-api.tinkoff.ru/rest';

  console.log('ENV FILE LOADED');
  console.log('TBANK_TOKEN exists:', Boolean(token));
  console.log('TBANK_TOKEN length:', token ? token.length : 0);
  console.log('TBANK_TOKEN prefix:', token ? token.slice(0, 12) : null);
  console.log('TBANK_BASE_URL:', baseUrl);

  if (!token) {
    throw new Error('TBANK_TOKEN is empty or not loaded from .env');
  }

  const url =
    `${baseUrl}/tinkoff.public.invest.api.contract.v1.UsersService/GetAccounts`;

  const response = await axios.post(
    url,
    {},
    {
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        'Content-Type': 'application/json'
      },
      timeout: 10000
    }
  );

  console.log(JSON.stringify(response.data, null, 2));
}

main().catch((error) => {
  console.error('REQUEST FAILED');
  console.error('message:', error.message);
  console.error('response:', error.response?.data || null);
  process.exit(1);
});