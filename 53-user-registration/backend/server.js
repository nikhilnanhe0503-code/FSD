/**
 * Program 53: User Registration
 * User registration with data persistence
 * Topics: POST endpoints, form validation, data storage
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let users = [];
let userId = 1;

// GET all users
app.get('/api/users', (req, res) => {
  res.json(users.map(u => ({ id: u.id, name: u.name, email: u.email, registeredAt: u.registeredAt })));
});

// POST register user
app.post('/api/users/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  if (users.some(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }
  
  const newUser = {
    id: userId++,
    name,
    email,
    password: hashPassword(password),
    registeredAt: new Date()
  };
  
  users.push(newUser);
  
  res.status(201).json({ 
    message: 'User registered successfully',
    user: { id: newUser.id, name: newUser.name, email: newUser.email }
  });
});

// POST login
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email);
  if (!user || !verifyPassword(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  res.json({ 
    message: 'Login successful',
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// Simple password hashing (use real bcrypt in production)
function hashPassword(pwd) {
  return Buffer.from(pwd).toString('base64');
}

function verifyPassword(pwd, hash) {
  return Buffer.from(pwd).toString('base64') === hash;
}

app.listen(PORT, () => {
  console.log(`✅ User Registration server running on http://localhost:${PORT}`);
});
