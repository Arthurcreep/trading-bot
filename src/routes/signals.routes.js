const router = require('express').Router();
const signalsController = require('../controllers/signals.controller');

router.get('/', signalsController.getSignals);

module.exports = router;