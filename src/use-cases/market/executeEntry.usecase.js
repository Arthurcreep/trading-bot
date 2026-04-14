const env = require('../../config/env');
const positionsRepository = require('../../repositories/positions.repository');
const tradesRepository = require('../../repositories/trades.repository');
const { sendMessage } = require('../../services/telegram/telegram.service');
const { buyMarket } = require('../../services/tbank/tbankOrders.service');

async function executeEntry({ decision, instrumentId }) {
  const ticker = decision.ticker;
  const entryPrice = Number(decision.payload.lastPrice);
  const quantityLots = env.execution.buyLots;

  if (env.execution.mode === 'paper') {
    const position = await positionsRepository.create({
      ticker,
      figi: null,
      instrumentUid: instrumentId,
      entryPrice,
      quantity: quantityLots,
      lots: quantityLots,
      buyCommission: 0,
      status: 'OPEN',
      openedAt: new Date()
    });

    await tradesRepository.create({
      positionId: position.id,
      ticker,
      side: 'BUY',
      price: entryPrice,
      quantity: quantityLots,
      lots: quantityLots,
      commission: 0,
      brokerOrderId: null,
      createdAt: new Date()
    });

    await sendMessage(
      `📈 BUY (paper)\nTicker: ${ticker}\nPrice: ${entryPrice}\nLots: ${quantityLots}`
    );

    return {
      mode: 'paper',
      ticker,
      positionId: position.id,
      entryPrice,
      quantityLots
    };
  }

  const order = await buyMarket({
    instrumentId,
    quantity: quantityLots
  });

  const position = await positionsRepository.create({
    ticker,
    figi: null,
    instrumentUid: instrumentId,
    entryPrice,
    quantity: quantityLots,
    lots: quantityLots,
    buyCommission: 0,
    status: 'OPEN',
    openedAt: new Date()
  });

  await tradesRepository.create({
    positionId: position.id,
    ticker,
    side: 'BUY',
    price: entryPrice,
    quantity: quantityLots,
    lots: quantityLots,
    commission: 0,
    brokerOrderId: order.orderId || null,
    createdAt: new Date()
  });

  await sendMessage(
    `📈 BUY (live)\nTicker: ${ticker}\nPrice: ${entryPrice}\nLots: ${quantityLots}`
  );

  return {
    mode: 'live',
    ticker,
    positionId: position.id,
    entryPrice,
    quantityLots,
    brokerOrderId: order.orderId || null
  };
}

module.exports = executeEntry;