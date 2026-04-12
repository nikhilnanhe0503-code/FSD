const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const services = [
  { name: 'API Server', status: 'online', uptime: '99.9%' },
  { name: 'Database', status: 'online', uptime: '99.8%' },
  { name: 'Cache', status: 'online', uptime: '100%' }
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

app.get('/api/services', (req, res) => {
  res.json(services);
});

app.get('/api/ping', (req, res) => {
  res.json({ message: 'pong', responseTime: Date.now() });
});

app.listen(PORT, () => console.log(`✅ Status Checker on http://localhost:${PORT}`));
