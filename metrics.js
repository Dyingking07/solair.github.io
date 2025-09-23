const express = require('express');
const router = express.Router();
const metricsController = require('../controllers/metricsController');

router.post('/receive', metricsController.receiveMetrics); // ESP8266 posts here
router.get('/current', metricsController.getCurrentMetrics);
router.get('/history', metricsController.getHistory);
router.get('/export', metricsController.exportData);

module.exports = router;