const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let posts = [
  { id: 1, title: 'Getting Started with Express', content: 'Learn Express basics', author: 'Admin', createdAt: new Date('2024-01-01') }
];
let postId = 2;

app.get('/api/posts', (req, res) => {
  res.json(posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

app.get('/api/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

app.post('/api/posts', (req, res) => {
  const { title, content, author } = req.body;
  if (!title || !content || !author) return res.status(400).json({ error: 'Required fields missing' });
  
  const post = { id: postId++, title, content, author, createdAt: new Date() };
  posts.push(post);
  res.status(201).json(post);
});

app.listen(PORT, () => console.log(`✅ Blog Post API on http://localhost:${PORT}`));
