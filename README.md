# EdTech Learning Task Manager — Full Assignment

## Overview
This project implements a role-based Learning Task Manager with two roles:
- **student** — CRUD on own tasks only
- **teacher** — view tasks created by teacher and tasks from their assigned students; edit/delete only tasks they created

Tech: React (client), Node + Express + MongoDB (server).

---

## Setup (server)

1. `cd server`
2. `cp .env.example .env` and edit values (MONGO_URI, JWT_SECRET)
3. `npm install`
4. Start MongoDB (e.g. `mongod` or use Atlas)
5. Seed sample users (teacher & student): `npm run seed`
6. Run server: `npm run dev` (or `npm start`)

Default server runs on `http://localhost:5000`.

**Seeded accounts**
- teacher@example.com / teacher123
- student@example.com / student123

---

## Setup (client)

1. `cd client`
2. `npm install`
3. Optionally set `REACT_APP_API_URL` in `.env` (default `http://localhost:5000`)
4. `npm start`

Open `http://localhost:3000`.

---

## Endpoints (summary)

- `POST /auth/signup` — body: `{ email, password, role, teacherId? }`
- `POST /auth/login` — body: `{ email, password }` returns `{ token, user }`
- `GET /tasks` — protected (JWT)
- `POST /tasks` — protected `{ userId, title, description?, dueDate?, progress? }` (userId must equal logged-in id)
- `PUT /tasks/:id` — protected (only task owner)
- `DELETE /tasks/:id` — protected (only task owner)

All errors return consistent JSON: `{ success: false, message: "..." }`.

---

## Video Walkthrough Checklist (5–10 minutes)
Record a screen video demonstrating:
1. Login as teacher (teacher@example.com / teacher123) — show teacher dashboard.
2. Login as student (student@example.com / student123) — show student dashboard restricted view.
3. Create a task as student, show it visible to teacher.
4. Create a task as teacher, show that teacher can edit/delete their task but student cannot delete teacher’s tasks.
5. Code walkthrough: show `middleware/authMiddleware.js`, `controllers/taskController.js`, and `routes/tasks.js` where authorization logic lives.
6. Explain README: where token stored (localStorage), known issues, and any AI assistance (if used).

---

## AI usage disclosure
If AI was used to generate code, include a section:
- "AI helped with X: e.g., scaffolding routes and example validation. I implemented and tested all behavior and fixed issues."

---
