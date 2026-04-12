# Program 51: Express Hello World

A basic Express server demonstrating fundamental concepts of server setup, routing, and middleware.

## Features
- Simple Express server on port 3000
- Multiple API endpoints (GET, POST)
- CORS enabled for frontend communication
- Basic error handling and 404 responses

## API Endpoints

### GET /api
Returns server info and timestamp

### POST /api/message
Accepts JSON body with `text` field, echoes back the message

### GET /api/greet/:name
Returns a personalized greeting

## Setup & Run

```bash
# Install dependencies
npm install

# Start server
npm start

# Open frontend
Visit http://localhost:3000 in your browser
```

## Tech Stack
- Node.js
- Express.js
- CORS middleware

## Learning Points
- Express initialization and routing
- Request/response handling
- Middleware setup
- Cross-origin resource sharing
