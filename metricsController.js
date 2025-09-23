const Metric = require('../models/Metric');

let ioInstance = null;

exports.setupSocket = (io) => {
  ioInstance = io;
};

exports.receiveMetrics = async (req, res) => {
  try {
    const metric = new Metric(req.body);
    await metric.save();
    // Broadcast to all clients
    if (ioInstance) ioInstance.emit('metricsUpdate', metric);
    res.status(201).json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getCurrentMetrics = async (req, res) => {
  try {
    const latest = await Metric.findOne().sort({ timestamp: -1 });
    res.json(latest || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getHistory = async (req, res) => {
  try {
    // Optional time range: ?range=24h, 1d, 7d, etc.
    const { range } = req.query;
    let query = {};
    if (range) {
      // Simple parser: '24h' = 24*60*60*1000 ms
      let ms = 0;
      if (range.endsWith('h')) ms = parseInt(range) * 3600000;
      else if (range.endsWith('d')) ms = parseInt(range) * 86400000;
      const cutoff = new Date(Date.now() - ms);
      query.timestamp = { $gte: cutoff };
    }
    const history = await Metric.find(query).sort({ timestamp: 1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.exportData = async (req, res) => {
  try {
    const metrics = await Metric.find().sort({ timestamp: 1 });
    const csvRows = [
      "timestamp,solarVoltage,solarCurrent,solarPower,windVoltage,windCurrent,windSpeed,batteryVoltage,batterySOC,batteryHealth,efficiency,totalPower,overallHealth"
    ];
    metrics.forEach(m => {
      csvRows.push([
        m.timestamp.toISOString(),
        m.solar?.voltage ?? "",
        m.solar?.current ?? "",
        m.solar?.power ?? "",
        m.wind?.voltage ?? "",
        m.wind?.current ?? "",
        m.wind?.speed ?? "",
        m.battery?.voltage ?? "",
        m.battery?.soc ?? "",
        m.battery?.health ?? "",
        m.efficiency?.value ?? "",
        m.efficiency?.totalPower ?? "",
        m.system?.overallHealth ?? ""
      ].join(','));
    });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="metrics.csv"');
    res.send(csvRows.join('\n'));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};