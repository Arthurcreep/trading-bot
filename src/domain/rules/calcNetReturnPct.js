function calcNetReturnPct({
  entryPrice,
  currentPrice,
  quantity,
  buyCommission = 0,
  sellCommission = 0
}) {
  const entryValue = Number(entryPrice) * Number(quantity);
  const currentValue = Number(currentPrice) * Number(quantity);

  if (!entryValue) {
    return 0;
  }

  const netPnl =
    currentValue - entryValue - Number(buyCommission) - Number(sellCommission);

  return (netPnl / entryValue) * 100;
}

module.exports = calcNetReturnPct;