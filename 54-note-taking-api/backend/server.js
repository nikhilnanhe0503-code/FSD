/**
 * Program 54: Note Taking API
 * API for creating, editing, and retrieving notes
 */
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let notes = [];
let noteId = 1;

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content required' });
  
  const note = { id: noteId++, title, content, createdAt: new Date(), updatedAt: new Date() };
  notes.push(note);
  res.status(201).json(note);
});

app.put('/api/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  
  const { title, content } = req.body;
  if (title) note.title = title;
  if (content) note.content = content;
  note.updatedAt = new Date();
  
  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Note not found' });
  
  const deleted = notes.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(PORT, () => console.log(`✅ Note Taking API on http://localhost:${PORT}`));
