const router = require('express').Router();

const publicRoutes = require('./public');
const adminRoutes = require('./admin');

router.use('/', publicRoutes);
router.use('/admin', adminRoutes);

module.exports = router;