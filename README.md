#  Task Management System

A full-stack Task Management System built with **Node.js, Express, TypeScript, Prisma, SQLite, and Next.js**.

This project allows users to securely manage their personal tasks with authentication and full CRUD functionality.

---

##  Features

###  Authentication
- User Registration
- User Login
- User Logout
- JWT Access Token
- JWT Refresh Token
- Password hashing using bcryptjs

###  Task Management
- Create Task
- View All Tasks
- View Single Task
- Update Task
- Delete Task
- Toggle Task Status
- Search tasks by title
- Filter tasks by status
- Pagination support

###  Frontend
- Responsive UI
- Toast notifications
- Dashboard page
- Login and Register pages
- Auto token refresh handling

---

##  Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite
- JWT
- bcryptjs
- cors
- dotenv
- cookie-parser

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- React Hot Toast

---

##  Project Structure

```text
task-management-system/
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   │   └── env.ts
│   │   ├── lib/
│   │   │   └── prisma.ts
│   │   ├── utils/
│   │   │   └── jwt.ts
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.ts
│   │   │   └── error.middleware.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   └── task.service.ts
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   └── task.controller.ts
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   └── task.routes.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── lib/
│   │   └── api.ts
│   ├── types/
│   │   └── task.ts
│   ├── .env.local
│   └── package.json
│
└── README.md
```

---

##  Setup Instructions

### 1. Open the project folder

```bash
cd task-management-system
```

---

## 2. Backend Setup

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

##  Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET=access_secret_123
JWT_REFRESH_SECRET=refresh_secret_123
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
```

### Frontend (`frontend/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

##  API Endpoints

### Auth Routes

| Method | Endpoint |
|--------|----------|
| POST | /auth/register |
| POST | /auth/login |
| POST | /auth/refresh |
| POST | /auth/logout |

### Task Routes

| Method | Endpoint |
|--------|----------|
| GET | /tasks |
| POST | /tasks |
| GET | /tasks/:id |
| PATCH | /tasks/:id |
| DELETE | /tasks/:id |
| PATCH | /tasks/:id/toggle |

---

##  Query Parameters

Example:

```http
GET /tasks?page=1&limit=5&status=pending&search=task
```

Supported query parameters:
- `page` → page number
- `limit` → number of tasks per page
- `status` → filter by status
- `search` → search by task title

---

##  Authentication Flow

1. User logs in and receives:
   - access token
   - refresh token
2. Access token is used for protected API requests
3. If the access token expires, refresh token is used to generate a new access token
4. On logout, tokens are cleared

---

##  Testing

You can test this project using:
- Thunder Client
- Postman
- Frontend UI

### Example Test User

```text
Email: swati@example.com
Password: 123456
```

You can also register a new user from the frontend.

---

##  Notes

- Backend must run before frontend
- Both servers should run at the same time
- Ensure correct `.env` setup
- CORS is configured for `http://localhost:3000`
- SQLite database is created through Prisma migration

---

##  Run URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

---

##  Author

Swati Verma  