const router = require('express').Router();
const tradesController = require('../controllers/trades.controller');

router.get('/', tradesController.getTrades);

module.exports = router;