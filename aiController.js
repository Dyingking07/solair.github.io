const Metric = require('../models/Metric');

exports.getAIStatus = async (req, res) => {
  try {
    const latest = await Metric.findOne().sort({ timestamp: -1 });
    res.json(latest?.ai || { status: 'Initializing...', recommendations: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};