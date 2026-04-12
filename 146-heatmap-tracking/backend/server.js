const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let heatmaptracking = [];
let id = 1;

app.get('/api/heatmaptracking', (req, res) => res.json(heatmaptracking));
app.get('/api/heatmaptracking/:id', (req, res) => {
  const item = heatmaptracking.find(i => i.id === parseInt(req.params.id));
  res.status(item ? 200 : 404).json(item || { error: 'Not found' });
});
app.post('/api/heatmaptracking', (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const item = { id: id++, title, content, created: new Date() };
  heatmaptracking.push(item);
  res.status(201).json(item);
});
app.put('/api/heatmaptracking/:id', (req, res) => {
  const item = heatmaptracking.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  Object.assign(item, req.body);
  res.json(item);
});
app.delete('/api/heatmaptracking/:id', (req, res) => {
  const idx = heatmaptracking.findIndex(i => i.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const [deleted] = heatmaptracking.splice(idx, 1);
  res.json(deleted);
});
app.listen(process.env.PORT || 3000, () => console.log('✅ 🔥 Heatmap server running'));