const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let events = [];
let eventId = 1;

app.get('/api/events', (req, res) => {
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  res.json(sorted);
});

app.post('/api/events', (req, res) => {
  const { name, date, location } = req.body;
  if (!name || !date || !location) return res.status(400).json({ error: 'Required fields missing' });
  
  const event = { id: eventId++, name, date, location, createdAt: new Date() };
  events.push(event);
  res.status(201).json(event);
});

app.delete('/api/events/:id', (req, res) => {
  const index = events.findIndex(e => e.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Event not found' });
  const deleted = events.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(PORT, () => console.log(`✅ Event Manager on http://localhost:${PORT}`));
