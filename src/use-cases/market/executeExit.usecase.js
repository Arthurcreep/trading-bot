const env = require('../../config/env');
const positionsRepository = require('../../repositories/positions.repository');
const tradesRepository = require('../../repositories/trades.repository');
const { sendMessage } = require('../../services/telegram/telegram.service');
const { sellMarket } = require('../../services/tbank/tbankOrders.service');

async function executeExit({ position, currentPrice, netReturnPct }) {
  if (env.execution.mode === 'paper') {
    await positionsRepository.closeById(position.id, {
      exitPrice: currentPrice,
      sellCommission: 0,
      netReturnPct,
      closedAt: new Date()
    });

    await tradesRepository.create({
      positionId: position.id,
      ticker: position.ticker,
      side: 'SELL',
      price: currentPrice,
      quantity: position.quantity,
      lots: position.lots,
      commission: 0,
      brokerOrderId: null,
      createdAt: new Date()
    });

    await sendMessage(
      `📉 SELL (paper)\nTicker: ${position.ticker}\nPrice: ${currentPrice}\nPnL: ${netReturnPct.toFixed(2)}%`
    );

    return {
      mode: 'paper',
      ticker: position.ticker,
      positionId: position.id,
      exitPrice: currentPrice,
      netReturnPct
    };
  }

  const order = await sellMarket({
    instrumentId: position.instrumentUid,
    quantity: position.lots || env.execution.sellLots
  });

  await positionsRepository.closeById(position.id, {
    exitPrice: currentPrice,
    sellCommission: 0,
    netReturnPct,
    closedAt: new Date()
  });

  await tradesRepository.create({
    positionId: position.id,
    ticker: position.ticker,
    side: 'SELL',
    price: currentPrice,
    quantity: position.quantity,
    lots: position.lots,
    commission: 0,
    brokerOrderId: order.orderId || null,
    createdAt: new Date()
  });

  await sendMessage(
    `📉 SELL (live)\nTicker: ${position.ticker}\nPrice: ${currentPrice}\nPnL: ${netReturnPct.toFixed(2)}%`
  );

  return {
    mode: 'live',
    ticker: position.ticker,
    positionId: position.id,
    exitPrice: currentPrice,
    netReturnPct,
    brokerOrderId: order.orderId || null
  };
}

module.exports = executeExit;