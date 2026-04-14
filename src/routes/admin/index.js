const router = require('express').Router();

const systemRoutes = require('./system.routes');
const marketRoutes = require('./market.routes');
const runtimeRoutes = require('./runtime.routes');

router.use('/system', systemRoutes);
router.use('/market', marketRoutes);
router.use('/runtime', runtimeRoutes);

module.exports = router;