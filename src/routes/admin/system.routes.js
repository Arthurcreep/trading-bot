const router = require('express').Router();
const adminController = require('../../controllers/admin.controller');

router.get('/ping', adminController.ping);

module.exports = router;