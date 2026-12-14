# Task Management System — REST API

A beginner-friendly REST API to create, view, update, delete, search, filter and sort tasks stored in MongoDB.

## Features
- Express server and MongoDB connection using Mongoose.
- Task CRUD endpoints with schema validation.
- Filter by status and priority; search by title; sort by latest, oldest or due date.
- Task summary counts.
- JSON responses, invalid ID checks and centralized error handling.

## Requirements
Node.js LTS, MongoDB Community Server or MongoDB Atlas, and Postman.

## Setup
```bash
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI` with your local MongoDB URL or Atlas connection string.
```bash
npm run dev
```
Server: `http://localhost:5000`

## Environment variables
- `PORT` — server port (default 5000)
- `MONGO_URI` — MongoDB connection string. Never commit `.env`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Task summary |
| GET | `/api/tasks?status=Pending` | Filter by status |
| GET | `/api/tasks?priority=High` | Filter by priority |
| GET | `/api/tasks?search=assignment` | Search by title |
| GET | `/api/tasks?sort=oldest` | Sort tasks |

### Example POST body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

## Postman
Import `postman/Task-Management-API.postman_collection.json` and set `baseUrl` to `http://localhost:5000`. Run Create Task first; copy its returned `_id` into the `taskId` collection variable to test get/update/delete.

## Deployment
Deploy the Node application to Render or Railway and configure `MONGO_URI` and `PORT` as environment variables. Use MongoDB Atlas for the hosted database.

## AI usage note
AI assistance was used for planning, code explanation/debugging and documentation. Review and understand all code before submission.
