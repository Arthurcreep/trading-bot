const tbankClient = require('./tbankClient');
const env = require('../../config/env');

async function getWithdrawLimits() {
  return tbankClient.post(
    '/tinkoff.public.invest.api.contract.v1.OperationsService/GetWithdrawLimits',
    {
      accountId: env.tbank.accountId
    }
  );
}

function moneyValueToNumber(value) {
  if (!value) return 0;
  const units = Number(value.units || 0);
  const nano = Number(value.nano || 0);
  return units + nano / 1e9;
}

async function getAvailableCashRub() {
  const data = await getWithdrawLimits();
  const money = Array.isArray(data.money) ? data.money : [];

  const rub = money.find((item) => item.currency === 'rub');

  return rub ? moneyValueToNumber(rub) : 0;
}

module.exports = {
  getAvailableCashRub
};