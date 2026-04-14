const crypto = require('crypto');
const env = require('../../config/env');
const tbankClient = require('./tbankClient');

function makeOrderId() {
  return crypto.randomUUID();
}

async function postMarketOrder({ instrumentId, quantity, direction }) {
  const data = await tbankClient.post(
    '/tinkoff.public.invest.api.contract.v1.OrdersService/PostOrder',
    {
      instrumentId,
      quantity,
      direction,
      accountId: env.tbank.accountId,
      orderType: 'ORDER_TYPE_MARKET',
      orderId: makeOrderId()
    }
  );

  return data;
}

async function buyMarket({ instrumentId, quantity }) {
  return postMarketOrder({
    instrumentId,
    quantity,
    direction: 'ORDER_DIRECTION_BUY'
  });
}

async function sellMarket({ instrumentId, quantity }) {
  return postMarketOrder({
    instrumentId,
    quantity,
    direction: 'ORDER_DIRECTION_SELL'
  });
}

module.exports = {
  buyMarket,
  sellMarket
};