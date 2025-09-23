exports.connectArduino = (req, res) => {
  // Placeholder: could set a flag or send command to ESP via MQTT in future
  res.json({ success: true, message: "ESP8266 connect triggered." });
};

exports.startMonitoring = (req, res) => {
  res.json({ success: true, message: "Monitoring started." });
};

exports.runMaintenance = (req, res) => {
  res.json({ success: true, message: "Maintenance routine triggered." });
};