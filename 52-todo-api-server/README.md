# Program 52: TODO API Server

A complete CRUD API for managing todo items with a clean frontend interface.

## Features
- CREATE: Add new todos
- READ: Fetch all or single todos
- UPDATE: Mark todos as complete
- DELETE: Remove todos

## API Endpoints

### GET /api/todos
Returns all todos

### GET /api/todos/:id
Returns a single todo by ID

### POST /api/todos
Creates a new todo
```json
{ "title": "Learn Express" }
```

### PUT /api/todos/:id
Updates a todo
```json
{ "title": "Updated title", "completed": true }
```

### DELETE /api/todos/:id
Deletes a todo

## Setup & Run

```bash
cd backend
npm install
npm start
```

Visit `http://localhost:3000` in your browser.

## Tech Stack
- Node.js
- Express.js
- In-memory storage (can be replaced with database)
