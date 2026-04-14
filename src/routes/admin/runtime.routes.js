const router = require('express').Router();
const runtimeController = require('../../controllers/runtime.controller');

router.get('/', runtimeController.getRuntime);

module.exports = router;