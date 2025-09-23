const express = require('express');
const router = express.Router();
const controlController = require('../controllers/controlController');

router.post('/connect', controlController.connectArduino);
router.post('/start', controlController.startMonitoring);
router.post('/maintenance', controlController.runMaintenance);

module.exports = router;