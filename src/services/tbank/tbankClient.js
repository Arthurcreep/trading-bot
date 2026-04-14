const axios = require('axios');
const env = require('../../config/env');

const client = axios.create({
  baseURL: env.tbank.baseUrl,
  timeout: 15000,
  headers: {
    Authorization: `Bearer ${env.tbank.token}`,
    'Content-Type': 'application/json'
  }
});

async function post(path, body = {}) {
  const response = await client.post(path, body);
  return response.data;
}

module.exports = {
  post
};