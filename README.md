# Task Event Logger

A simplified **Task Event Logger** built with the **MERN Stack** using **TypeScript**.

This application allows users to create tasks, update their status, and automatically generates activity logs whenever a task status changes.

---

## Features

### Frontend
- Single-page React application
- View all active tasks
- Create new tasks
- Toggle task status
- Delete tasks
- Responsive UI
- Loading states
- Empty state UI
- Error handling
- Live Activity Feed

### Backend
- RESTful API with Express.js
- MongoDB & Mongoose
- Task module
- Activity Log module
- Automatic activity logging
- Request validation using Zod
- Centralized error handling
- Integration testing with Jest & Supertest

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- Zod

### Testing

- Jest
- Supertest

---

# Backend Setup

## 1. Navigate to backend

```bash
cd backend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Create `.env`

```env
PORT=5000

NODE_ENV=development

MONGO_URI=YOUR_MONGODB_URI

FRONTEND_URL=http://localhost:5173
```

## 4. Run backend

```bash
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

# Seed Demo Data

```bash
npm run seed
```

---

# Run Backend Tests

```bash
npm test
```

---

# Frontend Setup

## 1. Navigate to frontend

```bash
cd frontend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## 4. Run frontend

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# API Endpoints

## Tasks

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| PATCH | `/api/tasks/:id/toggle-status` | Toggle task status |
| DELETE | `/api/tasks/:id` | Delete task |

---

## Activity Logs

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/activity-logs` | Get all activity logs |

---

# Task Workflow

```text
To Do
   ↓
In Progress
   ↓
Done
   ↓
To Do
```

---

# Testing

The backend uses:

- Jest
- Supertest

Covered test cases:

- Create Task
- Get All Tasks
- Get Single Task
- Toggle Task Status
- Delete Task
- Activity Log Generation

Run tests:

```bash
npm test
```

---

# Environment Variables

## Backend

```env
PORT=
NODE_ENV=
MONGO_URI=
FRONTEND_URL=
```

## Frontend

```env
VITE_API_URL=
```
