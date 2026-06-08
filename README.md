# Task Management Application

A full-stack MERN task management app with JWT authentication, protected task APIs, and a responsive React dashboard. Users can register, log in, create tasks, edit tasks, delete tasks, search/filter tasks, and mark tasks as pending or completed.

## Features

- User registration and login
- JWT-based authentication
- Protected backend routes
- Create, view, update, and delete tasks
- Mark tasks as `completed` or `pending`
- Search tasks by title or description
- Filter tasks by status and priority
- Responsive React UI with functional components and hooks
- Form validation with React Hook Form and Yup
- API integration with Axios
- Toast notifications for user feedback

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- React Hook Form
- Yup
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- CORS
- ES modules

## Project Structure

```text
task_management/
|-- backend/
|   |-- middleware/
|   |   `-- auth.js
|   |-- models/
|   |   |-- Task.js
|   |   `-- User.js
|   |-- routes/
|   |   |-- auth.js
|   |   `-- tasks.js
|   |-- .env
|   |-- package.json
|   `-- server.js
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- Dashboard.jsx
|   |   |   |-- Login.jsx
|   |   |   |-- ProtectedRoute.jsx
|   |   |   |-- Signup.jsx
|   |   |   |-- TaskForm.jsx
|   |   |   `-- TaskList.jsx
|   |   |-- context/
|   |   |   `-- AuthContext.jsx
|   |   |-- App.jsx
|   |   `-- main.jsx
|   |-- .env
|   |-- package.json
|   `-- vite.config.js
`-- README.md
```

## Database Schemas

### User

```js
{
  name: String,
  username: String,
  email: String,
  password: String,
  profile: {
    firstName: String,
    lastName: String,
    bio: String
  }
}
```

### Task

```js
{
  title: String,
  description: String,
  status: "pending" | "completed",
  completed: Boolean,
  priority: "low" | "medium" | "high",
  user: ObjectId,
  userId: ObjectId
}
```

`status/userId` match the task requirements. `completed/user` are also kept for compatibility with the existing UI and older records.

## Environment Variables

Create `backend/.env`:

```env
MONGO_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_jwt_secret
```

Optional backend port:

```env
PORT=5000
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Important: do not include `/api` at the end of `VITE_API_URL`; the frontend code already adds `/api/auth` and `/api/tasks`.

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Run Locally

Start MongoDB first, either locally or with a MongoDB Atlas connection string in `backend/.env`.

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Default URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Frontend Routes

- `/login` - login page
- `/register` - registration page
- `/signup` - registration alias
- `/dashboard` - protected dashboard page

## API Endpoints

### Auth

#### Register

```http
POST /api/auth/register
```

Alias:

```http
POST /api/auth/signup
```

Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Current User Profile

```http
GET /api/auth/profile
```

Requires:

```http
Authorization: Bearer <token>
```

#### Update Profile

```http
PUT /api/auth/profile
```

Requires:

```http
Authorization: Bearer <token>
```

Body:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Task app user"
}
```

### Tasks

All task endpoints require:

```http
Authorization: Bearer <token>
```

#### Get Tasks

```http
GET /api/tasks
```

Supported query parameters:

- `search` - search title and description
- `completed` - `true` or `false`
- `status` - `pending` or `completed`
- `priority` - `low`, `medium`, or `high`
- `sortBy` - field name, default `createdAt`
- `sortOrder` - `asc` or `desc`, default `desc`

#### Create Task

```http
POST /api/tasks
```

Body:

```json
{
  "title": "Complete project",
  "description": "Finish the task management app",
  "status": "pending",
  "priority": "high"
}
```

#### Get Single Task

```http
GET /api/tasks/:id
```

#### Update Task

```http
PUT /api/tasks/:id
```

Body example:

```json
{
  "title": "Updated task",
  "description": "Updated task description",
  "status": "completed",
  "priority": "medium"
}
```

#### Delete Task

```http
DELETE /api/tasks/:id
```

## Available Scripts

### Backend

```bash
npm start
npm run dev
npm test
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Notes

- Backend files use ES module syntax because `backend/package.json` has `"type": "module"`.
- Passwords are hashed before saving with `bcryptjs`.
- JWT tokens are stored in `localStorage` on the frontend and sent in the `Authorization` header.
- The dashboard route is protected on the frontend, and task/profile APIs are protected on the backend.
