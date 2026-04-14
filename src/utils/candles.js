function normalizeCandle(raw, index) {
  return {
    index,
    time: raw.time,
    open: Number(raw.open),
    high: Number(raw.high),
    low: Number(raw.low),
    close: Number(raw.close),
    volume: Number(raw.volume || 0),
    isComplete: raw.isComplete !== false
  };
}

function toIsoDate(date) {
  return new Date(date).toISOString();
}

function hoursAgo(hours) {
  return new Date(Date.now() - hours * 60 * 60 * 1000);
}

function weeksAgo(weeks) {
  return new Date(Date.now() - weeks * 7 * 24 * 60 * 60 * 1000);
}

module.exports = {
  normalizeCandle,
  toIsoDate,
  hoursAgo,
  weeksAgo
};