const env = require('../../config/env');
const positionsRepository = require('../../repositories/positions.repository');
const decisionLogsRepository = require('../../repositories/decisionLogs.repository');
const { getAvailableCashRub } = require('../../services/tbank/tbankPortfolio.service');
const precheckTicker = require('./precheckTicker.usecase');

async function processEntryCandidates(results) {
  const decisions = [];
  const availableCash = await getAvailableCashRub();

  for (const item of results) {
    const ticker = item.ticker;
    const lastPrice = Number(item.meta?.lastClose || 0);
    const lastBarTime = item.meta?.lastBarTime || null;

    const precheck = precheckTicker({
      ticker,
      lastPrice,
      lastBarTime
    });

    if (!precheck.ok) {
      const decision = {
        ticker,
        decisionType: precheck.decisionType,
        reason: precheck.reason,
        payload: {
          ...precheck.payload,
          signal: item.signal
        }
      };

      await decisionLogsRepository.create(decision);
      decisions.push(decision);
      continue;
    }

    if (item.signal !== 'BUY') {
      const decision = {
        ticker,
        decisionType: 'NO_SIGNAL',
        reason: 'SIGNAL_IS_NULL',
        payload: { lastPrice, lastBarTime }
      };

      await decisionLogsRepository.create(decision);
      decisions.push(decision);
      continue;
    }

    const existingPosition = await positionsRepository.findOpenByTicker(ticker);
    if (existingPosition) {
      const decision = {
        ticker,
        decisionType: 'ENTRY_SKIPPED',
        reason: 'POSITION_ALREADY_OPEN',
        payload: { lastPrice, lastBarTime }
      };

      await decisionLogsRepository.create(decision);
      decisions.push(decision);
      continue;
    }

    if (availableCash < env.trading.budgetPerTradeRub) {
      const decision = {
        ticker,
        decisionType: 'ENTRY_SKIPPED',
        reason: 'INSUFFICIENT_CASH',
        payload: {
          lastPrice,
          lastBarTime,
          availableCash,
          budget: env.trading.budgetPerTradeRub
        }
      };

      await decisionLogsRepository.create(decision);
      decisions.push(decision);
      continue;
    }

    const decision = {
      ticker,
      decisionType: 'ENTRY_ALLOWED',
      reason: 'DRY_RUN_OK',
      payload: {
        lastPrice,
        lastBarTime,
        availableCash,
        budget: env.trading.budgetPerTradeRub
      }
    };

    await decisionLogsRepository.create(decision);
    decisions.push(decision);
  }

  return decisions;
}

module.exports = processEntryCandidates;