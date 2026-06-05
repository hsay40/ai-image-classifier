# TaskFlow Pro — Production-Ready Task Management Web App

TaskFlow Pro is a full-stack task management platform built with the MERN stack (MongoDB, Express, React, Node.js) and designed with a modern dashboard UX.

## Features

- Secure JWT authentication (signup, login, protected routes, logout)
- Password hashing with bcrypt
- Task CRUD operations
- Priority levels (Low/Medium/High)
- Due dates, descriptions, categories, tags
- Kanban drag-and-drop task workflow (To Do / In Progress / Done)
- Search and filter tasks
- Dashboard analytics (total/completed/pending/upcoming/overdue)
- Upcoming deadline notifications
- Dark mode toggle
- Export tasks to CSV
- Activity log backend support
- Responsive UI for desktop and mobile
- Seed script with realistic International School task data

## Tech Stack

### Frontend
- React + Vite
- TailwindCSS
- Framer Motion
- @hello-pangea/dnd
- Axios

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing
- node-cron reminder worker

## Folder Structure

```bash
/task-manager
   /frontend
      /src
         /components
         /pages
         /hooks
         /styles
         /context
         /services
   /backend
      /controllers
      /models
      /routes
      /middleware
      /config
      /data
      /utils
   package.json
   README.md
```

## Environment Variables

Create `backend/.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task-manager
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

Create `frontend/.env` (optional):

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation & Local Run

```bash
cd task-manager
npm install
npm run install:all
```

Run backend + frontend together:

```bash
npm run dev
```

Manual run:

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

## Sample Data (Indus International School Hyderabad)

Seed example users/tasks:

```bash
cd task-manager/backend
npm run seed
```

Demo user:
- Email: `coordinator@indusschool.edu`
- Password: `Password@123`

## API Highlights

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/tasks/analytics`
- `GET /api/tasks/export/csv`
- `GET /api/notifications`

## Screenshots

> Add your screenshots here after running locally.

```md
![Dashboard](./screenshots/dashboard.png)
```

## Production Notes

- Use HTTPS in production.
- Store JWT secret in secure secret manager.
- Add API rate limiting and input validation middleware for hardened production.
- Configure CI/CD and test coverage pipelines before deployment.
