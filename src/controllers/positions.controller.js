const listOpenPositions = require('../use-cases/positions/listOpenPositions.usecase');
const getPositionByTicker = require('../use-cases/positions/getPositionByTicker.usecase');

async function getOpenPositions(req, res, next) {
  try {
    const positions = await listOpenPositions();

    res.json({
      ok: true,
      count: positions.length,
      data: positions
    });
  } catch (error) {
    next(error);
  }
}

async function getOpenPositionByTicker(req, res, next) {
  try {
    const { ticker } = req.params;

    const position = await getPositionByTicker(String(ticker).toUpperCase());

    res.json({
      ok: true,
      data: position
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getOpenPositions,
  getOpenPositionByTicker
};