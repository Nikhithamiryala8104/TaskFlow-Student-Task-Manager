# Testing

## Automated backend tests

From the project root:

```powershell
cd server
npm test
```

The current Jest/Supertest suite verifies:

- Health endpoint
- Protected task route
- Protected dashboard route
- Centralized 404 response
- Invalid bearer token rejection

Executed result: 1 suite passed, 5 tests passed.

Database-backed registration, login, CRUD, and ownership tests can be expanded using MongoDB Memory Server or a dedicated test database.

## Executed local verification

With MongoDB Server 9.0.9 running locally and `MONGODB_URI=mongodb://127.0.0.1:27017/taskflow`:

- Backend connected successfully to MongoDB.
- Registration succeeded.
- Login succeeded.
- `/api/auth/me` returned the registered user.
- Task creation succeeded.
- Status update changed the task to `Completed`.
- Task edit updated the title.
- Search returned the created task.
- Dashboard statistics returned the database count.
- Task deletion succeeded.
- Browser screenshots were captured for the landing, registration, dashboard, task list, and add-task pages.
- Browser registration was exercised on `http://127.0.0.1:5173/register`.
- Browser task creation, task listing, task details, dashboard refresh, and deletion were exercised against the local API and MongoDB.
- After browser deletion, dashboard totals returned to `0` and the task list displayed its empty state.

## Manual test checklist

1. Register with a valid name, email, and password of at least 8 characters.
2. Confirm duplicate registration is rejected.
3. Confirm invalid login credentials are rejected.
4. Confirm logout and protected-route behavior.
5. Create tasks with Low, Medium, and High priority.
6. Search by title.
7. Filter by status, priority, and subject.
8. Sort by due date and creation date.
9. Show overdue tasks.
10. Open task details.
11. Edit a task and confirm updated fields.
12. Change status from a task card and details workflow.
13. Delete with confirmation.
14. Confirm dashboard counts match database records.
15. Confirm a second user cannot read or edit the first user's task.
16. Enter invalid IDs and missing fields; verify meaningful errors.
