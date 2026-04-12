# Complete Program Generation Guide (61-200)

## Overview
This guide provides templates and specifications for generating programs 61-200.

---

## PROGRAMS 61-70: MongoDB CRUD Operations

### Template Structure for DB Programs

**Backend Template (server.js):**
```javascript
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Simulated database
let items = [];
let itemId = 1;

// GET all items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// GET single item
app.get('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

// POST create
app.post('/api/items', (req, res) => {
  const { name, data } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  
  const item = { id: itemId++, name, data, createdAt: new Date() };
  items.push(item);
  res.status(201).json(item);
});

// PUT update
app.put('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  
  Object.assign(item, req.body);
  item.updatedAt = new Date();
  res.json(item);
});

// DELETE
app.delete('/api/items/:id', (req, res) => {
  const idx = items.findIndex(i => i.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  
  const deleted = items.splice(idx, 1);
  res.json(deleted[0]);
});

app.listen(PORT, () => console.log(`✅ Server on http://localhost:${PORT}`));
```

**Frontend Template (index.html):**
```html
<!DOCTYPE html>
<html>
<head>
  <title>Program - [NAME]</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h1>[PROGRAM TITLE]</h1>
    <div class="form-section">
      <input type="text" id="itemInput" placeholder="Enter item...">
      <button onclick="addItem()">Add</button>
    </div>
    <div id="itemsList" class="list"></div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

**Frontend Template (style.css):**
```css
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI'; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 20px; }
.container { max-width: 800px; margin: 0 auto; background: white; border-radius: 10px; padding: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); }
h1 { color: #333; margin-bottom: 30px; text-align: center; }
.form-section { display: flex; gap: 10px; margin-bottom: 30px; }
input { flex: 1; padding: 12px; border: 2px solid #ddd; border-radius: 5px; font-size: 1em; }
button { padding: 12px 30px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; }
button:hover { background: #764ba2; }
.list-item { background: #f8f9fa; padding: 15px; margin-bottom: 10px; border-radius: 5px; border-left: 4px solid #667eea; display: flex; justify-content: space-between; align-items: center; }
.btn-delete { padding: 6px 12px; background: #e74c3c; color: white; border: none; border-radius: 3px; cursor: pointer; font-size: 0.9em; }
```

**Frontend Template (script.js):**
```javascript
const API_URL = 'http://localhost:3000/api/items';

document.addEventListener('DOMContentLoaded', loadItems);

async function loadItems() {
  try {
    const response = await fetch(API_URL);
    const items = await response.json();
    const list = document.getElementById('itemsList');
    list.innerHTML = items.map(item => `
      <div class="list-item">
        <span>${item.name}</span>
        <button class="btn-delete" onclick="deleteItem(${item.id})">Delete</button>
      </div>
    `).join('') || '<p>No items</p>';
  } catch (error) { console.error(error); }
}

async function addItem() {
  const input = document.getElementById('itemInput');
  const name = input.value.trim();
  if (!name) return;
  
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    input.value = '';
    loadItems();
  } catch (error) { console.error(error); }
}

async function deleteItem(id) {
  if (confirm('Delete?')) {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      loadItems();
    } catch (error) { console.error(error); }
  }
}
```

---

## PROGRAMS 61-100: Database Operations

| # | Name | DB Focus | Folder Creation |
|---|------|----------|-----------------|
| 61 | MongoDB Basic CRUD | Document insertion, queries | `mkdir -p 61-mongodb-basic-crud/{backend,frontend}` |
| 62 | User Database | User collection, profiles | `mkdir -p 62-user-database/{backend,frontend}` |
| 63 | Product Database | Inventory, stock | `mkdir -p 63-product-database/{backend,frontend}` |
| 64 | Inventory System | Stock tracking, alerts | `mkdir -p 64-inventory-system/{backend,frontend}` |
| 65 | Order Database | Orders, transactions | `mkdir -p 65-order-database/{backend,frontend}` |
| 66 | Task Management | Tasks, assignments | `mkdir -p 66-task-management/{backend,frontend}` |
| 67 | Expense Tracker | Categories, reports | `mkdir -p 67-expense-tracker/{backend,frontend}` |
| 68 | Student Records | Queries, searching | `mkdir -p 68-student-records/{backend,frontend}` |
| 69 | Library System | Books, checkout | `mkdir -p 69-library-system/{backend,frontend}` |
| 70 | Poll/Survey System | Voting, aggregation | `mkdir -p 70-poll-survey-system/{backend,frontend}` |

---

## PROGRAMS 71-100: Advanced Features Template

### Template for Auth Programs (71-80)

**Backend Addition (server.js):**
```javascript
// JWT tokens (install: npm install jsonwebtoken)
const jwt = require('jsonwebtoken');
const SECRET = 'your-secret-key';

// Register endpoint
app.post('/api/auth/register', (req, res) => {
  const { email, password } = req.body;
  // Validate and hash password
  // Store in database
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  // Verify credentials
  const token = jwt.sign({ userId: user.id, email }, SECRET, { expiresIn: '24h' });
  res.json({ token });
});

// Middleware to verify token
function verifyToken(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Protected route
app.get('/api/profile', verifyToken, (req, res) => {
  res.json({ user: req.user });
});
```

### Template for File Upload (81-90)

**Backend Addition (server.js):**
```javascript
// Install: npm install multer
const multer = require('multer');
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({ message: 'File uploaded', file: req.file.filename });
});

app.get('/api/files/:filename', (req, res) => {
  res.download(`./uploads/${req.params.filename}`);
});
```

---

## PROGRAMS 101-150: Advanced Features

### Template for Payment Integration (111-120)

**Backend Addition (server.js):**
```javascript
// Stripe (install: npm install stripe)
const stripe = require('stripe')(process.env.STRIPE_KEY);

app.post('/api/payment/charge', async (req, res) => {
  const { amount, token, description } = req.body;
  
  try {
    const charge = await stripe.charges.create({
      amount: amount * 100, // cents
      currency: 'usd',
      source: token,
      description
    });
    res.json({ success: true, chargeId: charge.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

### Template for Real-time Features (91-100)

**Backend Addition (server.js):**
```javascript
// Install: npm install socket.io express-session
const socketIO = require('socket.io');
const io = socketIO(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('message', (data) => {
    io.emit('message', { from: socket.id, text: data });
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});
```

---

## PROGRAMS 151-200: Professional Applications

### Template for Social Features (151-160)

```javascript
// User profiles
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  res.json(user);
});

// Follow system
app.post('/api/users/:id/follow', verifyToken, (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user.followers) user.followers = [];
  user.followers.push(req.user.userId);
 res.json({ message: 'Followed' });
});

// Timeline/feed
app.get('/api/feed', verifyToken, (req, res) => {
  const following = req.user.following || [];
  const feed = posts.filter(p => following.includes(p.authorId));
  res.json(feed);
});
```

### Template for CMS (161-170)

```javascript
// Posts management
app.get('/api/posts', (req, res) => {
  const { category, search } = req.query;
  let filtered = posts;
  if (category) filtered = filtered.filter(p => p.category === category);
  if (search) filtered = filtered.filter(p => p.title.includes(search));
  res.json(filtered);
});

// Publishing workflow
app.post('/api/posts/:id/publish', verifyToken, (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  post.status = 'published';
  post.publishedAt = new Date();
  res.json(post);
});
```

---

## Quick Generation Steps

### 1. Create Directories
```bash
# For each program XX (61-200)
mkdir -p XX-program-name/frontend XX-program-name/backend
```

### 2. Copy Files
- Copy `package.json` from previous programs
- Modify `server.js` based on program specs
- Customize HTML/CSS/JS for features

### 3. Install & Run
```bash
cd backend
npm install
npm start
```

---

## Customization Guidelines

### For Each Program:
1. **Change API endpoints** to match program purpose
2. **Modify data structure** based on domain
3. **Update frontend UI** for specific features
4. **Add validation** as needed
5. **Update README.md** with program details

### Common Patterns:
- **CRUD**: Create, Read, Update, Delete operations
- **Filtering**: Query parameters for search/filter
- **Sorting**: Sort by date, name, etc.
- **Pagination**: Limit/offset for large datasets
- **Authentication**: JWT tokens for protected routes

---

## For Programs 151-200 - Complex Features

These require:
1. Multiple collections/tables
2.  Advanced relationships
3. Complex business logic
4. Real-time updates (WebSockets)
5. Payment processing
6. File handling

Use the templates above as base, then add specific integrations.

--

## Quick Tips

- **All use Express.js + JavaScript**
- **IN-MEMORY storage** provided (replace with MongoDB/PostgreSQL for production)
- **CORS enabled** for frontend-backend communication
- **Standard folder structure** keeps organization clean
- **Reuse templates** - change names, fields, and logic

---

Generated: April 2026
Programs: 61-200 (140 programs)
Framework: Node.js + Express.js
