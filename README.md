# 🌐 Superadmin Dashboard

A full-stack **Node.js + React** application for managing users, roles, audit logs, settings, and analytics with a clean admin UI.

---

## 📌 Features

- **Authentication** — JWT-based login (superadmin, user).
- **Users Management** — CRUD, role assignment, pagination, search/filter.
- **Roles Management** — CRUD with safe delete (cannot delete assigned roles).
- **Audit Logs** — Track user activities, filter by date/action/user.
- **Analytics Dashboard** — Cards showing total users, active users (7d), roles count.
- **Settings (Feature Toggles)** — Enable/disable features dynamically.
- **Frontend UI** — Clean React + Tailwind dashboard with protected routes.

---

## ⚙️ Tech Stack

### 🔹 Backend
- Node.js, Express.js  
- Prisma ORM + MySQL  
- JWT authentication  
- Middleware for role-based access  
- Audit logging  

### 🔹 Frontend
- React (Vite)  
- Material UI  
- TailwindCSS  
- Axios for API calls  

---

## 🛠 Setup Instructions

### 1. Clone Repo
git clone <your-repo-url>

cd superadmin-backend

### 2. Backend Setup
cd superadmin-backend

npm install

### Create a .env file:
DATABASE_URL="mysql://root:password@localhost:3306/superadmin_db"

JWT_SECRET="supersecret"

PORT=4000

### Run Prisma migrations:
npx prisma migrate dev --name init

npx prisma generate

### Seed superadmin:
node seed.js

### Start backend:
node src/app.js

Backend runs on: http://localhost:4000

 ### Frontend Setup
cd superadmin-frontend

npm install

npm run dev

Frontend runs on: http://localhost:5173

### 📡 API Endpoints

### 🔑 Auth

### POST /api/v1/auth/login — login with email/password.

### 👤 Users

### GET /api/v1/superadmin/users — list (pagination, filters).

### POST /api/v1/superadmin/users — create user.

### GET /api/v1/superadmin/users/:id — user details (roles + activity).

### PUT /api/v1/superadmin/users/:id — update user.

### DELETE /api/v1/superadmin/users/:id — delete user.

### Roles

### GET /api/v1/superadmin/roles

### POST /api/v1/superadmin/roles

### ### DELETE /api/v1/superadmin/roles/:id — safe delete

### POST /api/v1/superadmin/roles/assign-role

### 📜 Audit Logs

### GET /api/v1/superadmin/audit-logs — filter by user, action, date.

### 📊 Analytics

### GET /api/v1/superadmin/analytics/summary

### ⚙️ Settings

### GET /api/v1/superadmin/settings

### POST /api/v1/superadmin/settings