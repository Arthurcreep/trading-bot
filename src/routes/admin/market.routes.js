const router = require('express').Router();
const adminController = require('../../controllers/admin.controller');

router.post('/run-cycle', adminController.runMarketCycle);
router.post('/process-ticker/:ticker', adminController.processTicker);

module.exports = router;