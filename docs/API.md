# TaskFlow API

Base URL: `http://localhost:5000/api`

Protected endpoints require:

```text
Authorization: Bearer <jwt>
```

## Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a user |
| POST | `/auth/login` | Public | Log in and receive a JWT |
| GET | `/auth/me` | Protected | Return the current user |

Register body:

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "password": "password123"
}
```

## Tasks

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | List the current user's tasks |
| GET | `/tasks/:id` | Get one owned task |
| PUT | `/tasks/:id` | Replace or update editable task fields |
| PATCH | `/tasks/:id/status` | Change task status |
| DELETE | `/tasks/:id` | Delete an owned task |

Create or update body:

```json
{
  "title": "Database assignment",
  "description": "Complete the schema and submit the report.",
  "subject": "Databases",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-30"
}
```

List query parameters:

- `search`: title substring
- `status`: `Pending`, `In Progress`, or `Completed`
- `priority`: `Low`, `Medium`, or `High`
- `subject`: exact subject/category match
- `sort`: `dueDateAsc`, `dueDateDesc`, `createdAsc`, or `createdDesc`
- `overdue=true`: incomplete tasks with a past due date

## Dashboard

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/dashboard/stats` | Return counts, completion percentage, upcoming tasks, and recent tasks |

## Response format

Success:

```json
{
  "success": true,
  "message": "Optional success message",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Meaningful error message"
}
```
