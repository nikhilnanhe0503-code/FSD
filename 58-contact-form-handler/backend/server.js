const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let contacts = [];

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

app.post('/api/contact/submit', (req, res) => {
  const { name, email, phone, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }
  
  if (!validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  const contact = { id: contacts.length + 1, name, email, phone, message, submittedAt: new Date() };
  contacts.push(contact);
  
  res.status(201).json({ message: 'Contact message received', contact });
});

app.get('/api/contact/submissions', (req, res) => {
  res.json(contacts);
});

app.listen(PORT, () => console.log(`✅ Contact Form Handler on http://localhost:${PORT}`));
