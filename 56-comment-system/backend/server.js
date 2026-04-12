/**
 * Program 56: Comment System
 * Nested comments with threaded responses
 */
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let comments = [
  { id: 1, text: 'Great post!', authorId: 'user1', createdAt: new Date(), replies: [
    { id: 2, text: 'Thanks for reading!', authorId: 'user2', createdAt: new Date() }
  ]}
];
let commentId = 3;

app.get('/api/comments', (req, res) => {
  res.json(comments);
});

app.post('/api/comments', (req, res) => {
  const { text, authorId, parentId } = req.body;
  if (!text || !authorId) return res.status(400).json({ error: 'Required fields missing' });
  
  const comment = { id: commentId++, text, authorId, createdAt: new Date(), replies: [] };
  
  if (parentId) {
    const parent = comments.find(c => c.id === parentId);
    if (parent) parent.replies.push(comment);
  } else {
    comments.push(comment);
  }
  
  res.status(201).json(comment);
});

app.listen(PORT, () => console.log(`✅ Comment System on http://localhost:${PORT}`));
