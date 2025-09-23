const mongoose = require('mongoose');

const MetricSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  solar: {
    voltage: Number,
    current: Number,
    power: Number,
    health: String
  },
  wind: {
    voltage: Number,
    current: Number,
    speed: Number,
    health: String
  },
  battery: {
    voltage: Number,
    soc: Number,
    health: Number,
    healthStatus: String
  },
  efficiency: {
    value: Number,
    totalPower: Number
  },
  system: {
    overallHealth: String,
    nextMaintenance: String,
    solarMaintenance: Number,
    windMaintenance: Number,
    batteryMaintenance: Number
  },
  ai: {
    status: String,
    recommendations: [String]
  }
});

module.exports = mongoose.model('Metric', MetricSchema);