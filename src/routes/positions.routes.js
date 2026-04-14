const router = require('express').Router();
const positionsController = require('../controllers/positions.controller');

router.get('/', positionsController.getOpenPositions);
router.get('/:ticker', positionsController.getOpenPositionByTicker);

module.exports = router;