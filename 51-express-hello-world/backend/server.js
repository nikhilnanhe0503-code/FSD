/**
 * Program 51: Express Hello World
 * Basic Express server setup with simple routing
 * Topics: Server setup, routing, middleware
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Express Hello World!',
    timestamp: new Date(),
    version: '1.0.0'
  });
});

app.post('/api/message', (req, res) => {
  const { text } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: 'Message text is required' });
  }
  
  res.json({
    success: true,
    receivedMessage: text,
    echo: `You said: ${text}`,
    processedAt: new Date()
  });
});

app.get('/api/greet/:name', (req, res) => {
  const { name } = req.params;
  res.json({
    greeting: `Hello, ${name}!`,
    timestamp: new Date()
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Express Hello World server running on http://localhost:${PORT}`);
});
