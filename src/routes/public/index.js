const router = require('express').Router();

const healthRoutes = require('../health.routes');
const positionsRoutes = require('../positions.routes');
const tradesRoutes = require('../trades.routes');
const signalsRoutes = require('../signals.routes');
const decisionsRoutes = require('../decisions.routes');

router.use('/health', healthRoutes);
router.use('/positions', positionsRoutes);
router.use('/trades', tradesRoutes);
router.use('/signals', signalsRoutes);
router.use('/decisions', decisionsRoutes);

module.exports = router;