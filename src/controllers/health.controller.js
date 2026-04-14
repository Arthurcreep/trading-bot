function getHealth(req, res) {
  res.json({
    ok: true,
    service: 'trading-bot',
    env: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    requestId: req.requestId
  });
}

module.exports = {
  getHealth
};