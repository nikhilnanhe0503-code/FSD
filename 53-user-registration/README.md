# Program 53: User Registration

User registration system with login functionality.

## Features
- Register new users
- Email validation
- Duplicate email prevention
- User login
- List all registered users

## API Endpoints

### POST /api/users/register
```json
{ "name": "John", "email": "john@example.com", "password": "123456" }
```

### POST /api/users/login
```json
{ "email": "john@example.com", "password": "123456" }
```

### GET /api/users
Returns list of all registered users

## Setup & Run
```bash
cd backend
npm install
npm start
```

Visit `http://localhost:3000`
