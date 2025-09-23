const express = require('express');
const cors = require('cors');
const metricsRoutes = require('./routes/metrics');
const aiRoutes = require('./routes/ai');
const controlRoutes = require('./routes/control');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/metrics', metricsRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/control', controlRoutes);

module.exports = app;