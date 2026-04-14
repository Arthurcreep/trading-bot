const router = require('express').Router();
const decisionsController = require('../controllers/decisions.controller');

router.get('/', decisionsController.getDecisions);

module.exports = router;