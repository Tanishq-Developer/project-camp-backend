# Project Camp Backend

RESTful API backend for a collaborative project management system built with Node.js, Express 5, and MongoDB (Mongoose).

## Features
- **Authentication & Authorization**: Register, login, email verification, JWT access/refresh tokens, forgot/reset password, and role-based access control (Admin, Project Admin, Member).
- **Project Management**: Create, list, view, update, and delete projects.
- **Team Management**: Invite members, list members, update roles, and remove members.
- **Tasks & Subtasks**: Full task CRUD, status tracking (`todo`, `in_progress`, `done`), file attachments via Multer, and subtask management.
- **Notes & Health Check**: Project notes CRUD and API health check endpoint.

## Tech Stack
- Node.js, Express 5, MongoDB, Mongoose
- JWT (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`
- `express-validator`, `multer`, `nodemailer`, `mailgen`

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your MongoDB URI, JWT secrets, and Mailtrap SMTP credentials.
3. Start the dev server:
   ```bash
   npm run dev
   ```

See `PRD.md` for full API specifications.
