# TaskFlow - Student Task & Assignment Management System

TaskFlow is a responsive MERN-stack application for organizing assignments, projects, exams, and personal study tasks.

## Features

- Registration and login with bcrypt password hashing and JWT authentication
- Protected dashboard and task routes
- User-specific task records
- Task CRUD and status updates
- Search, status, priority, subject, overdue, and sorting controls
- Dashboard counts and completion percentage
- Upcoming deadlines and recent tasks
- Responsive UI, validation, loading states, empty states, notifications, and delete confirmation

## Technology

- React, React Router DOM, Axios
- Node.js and Express
- MongoDB and Mongoose
- JWT and bcryptjs
- Jest and Supertest

## Architecture

```text
client/
  src/
    components/
    context/
    pages/
    api.js
server/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
  tests/
docs/
screenshots/
```

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Code0 VS Code extension

## Installation

```powershell
cd "c:\Users\mirya\OneDrive\Desktop\mernstack project"
npm install --prefix server
npm install --prefix client
```

## Environment Configuration

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create `client/.env` if you need a custom API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env` files or credentials.

## MongoDB Setup

Local MongoDB:

1. Start MongoDB on port `27017`.
2. Use `mongodb://127.0.0.1:27017/taskflow`.
3. Mongoose creates collections when data is written.

MongoDB Atlas:

1. Create a cluster and database user.
2. Configure network access.
3. Put the Atlas connection string in `MONGODB_URI`.

## Run the Application

Terminal 1:

```powershell
cd server
npm run dev
```

Terminal 2:

```powershell
cd client
npm run dev
```

Open `http://localhost:5173`.

## API

See [API documentation](docs/API.md).

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/tasks`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/status`
- `DELETE /api/tasks/:id`
- `GET /api/dashboard/stats`

## Database Schema

### User

- `name`: required string
- `email`: required unique lowercase email
- `password`: required minimum 8 characters, bcrypt hashed, excluded from normal queries
- timestamps

### Task

- `title`: required string
- `description`: optional string
- `subject`: required string
- `priority`: Low, Medium, or High
- `status`: Pending, In Progress, or Completed
- `dueDate`: required date
- `user`: required User reference
- timestamps

## Testing

```powershell
cd server
npm test
```

See [testing documentation](docs/TESTING.md).

Executed verification:

- React production build passed.
- Backend Jest/Supertest suite passed: 1 suite and 5 tests.
- MongoDB Server 9.0.9 connected successfully.
- Live registration, login, `/me`, task CRUD, search, dashboard, and deletion workflow passed.
- CORS accepted both `localhost:5173` and `127.0.0.1:5173`.
- Health endpoint returned HTTP 200.
- Protected task and dashboard routes rejected unauthenticated requests with HTTP 401.
- Browser registration, task creation, listing, details, dashboard refresh, and deletion passed with local MongoDB.

## Code0 Usage

This repository was developed with standard VS Code tools and GitHub Copilot assistance available in the session. The Code0 extension (`frigga.code0`, v2.3.5) was installed for the project, but no real Code0 development activity was recorded. [The Code0 usage record](docs/CODE0-USAGE.md) remains a submission checklist and must not be presented as completed until the applicant has used and documented the extension with genuine prompts and verified outcomes.

## Screenshots

The repository includes screenshots in [screenshots/](screenshots/) for:

- Landing page
- Registration
- Dashboard
- Task list
- Add-task form
- Filled task form
- Populated task list
- Task details
- Empty state after deletion

## Demo

No live public demo is deployed yet because MongoDB Atlas, Render, and Vercel require active authenticated sessions and a database URI. Deployment files are included for Vercel and Render:

- `client/vercel.json`: React Router SPA fallback
- `render.yaml`: Express API service configuration

After deployment, add the public frontend and backend URLs here.

Repository: https://github.com/Nikhithamiryala8104/TaskFlow-Student-Task-Manager

## GitHub Submission

Before publishing:

1. Confirm `.env` files are ignored.
2. Add screenshots.
3. Complete manual testing.
4. Update the Code0 record.
5. Commit and push.

```powershell
git init
git add .
git commit -m "Complete TaskFlow MERN application"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
```

## Known Limitations

- JWTs are stored in browser local storage.
- No refresh-token rotation or server-side logout revocation.
- No email verification or password reset.
- Database-backed integration tests require a test database setup.
- No live public deployment is active; deployment requires provider accounts and a MongoDB Atlas URI.

## Future Enhancements

- Password reset and email verification
- User avatars
- Deadline notifications
- Calendar view
- Pagination
- Dark mode
- HTTP-only secure refresh-token cookies
