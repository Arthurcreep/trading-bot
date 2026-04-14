function quotationToNumber(value) {
  if (!value) return null;

  const units = Number(value.units || 0);
  const nano = Number(value.nano || 0);

  return units + nano / 1e9;
}

module.exports = {
  quotationToNumber
};