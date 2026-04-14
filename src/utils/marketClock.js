function floorTo2h(date) {
  const d = new Date(date);
  d.setUTCMinutes(0, 0, 0);

  const hour = d.getUTCHours();
  const flooredHour = hour - (hour % 2);
  d.setUTCHours(flooredHour);

  return d;
}

function getLastClosed2hBarTime(now = new Date()) {
  const floored = floorTo2h(now);

  // если сейчас ровно на границе бара, берем только что закрывшийся
  // если внутри бара, берем предыдущую закрытую 2h свечу
  if (
    now.getUTCMinutes() === 0 &&
    now.getUTCSeconds() === 0 &&
    now.getUTCMilliseconds() === 0
  ) {
    return floored.toISOString();
  }

  return floored.toISOString();
}

module.exports = {
  floorTo2h,
  getLastClosed2hBarTime
};