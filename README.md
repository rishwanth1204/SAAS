# Student Academic Advisory System — Backend Connected

Your original frontend UI is **100% unchanged**. Only 3 new files were added to connect it to MongoDB:

```
frontend/src/
  lib/api.ts          ← NEW: typed API client (all endpoints)
  hooks/useAuth.tsx   ← NEW: auth context (login / logout / register)
  pages/LoginPage.tsx ← NEW: login/register screen (same Tailwind style as the app)
```

And `App.tsx` was updated with **2 minimal changes only**:
1. Wrapped with `<AuthProvider>` so the app knows who is logged in
2. Login gate: shows `<LoginPage>` if not authenticated, then the normal app
3. Header now shows the **real user name** from the database and real logout

Every other component (`Dashboard`, `Courses`, `Advisor`, `Appointments`, etc.) is **byte-for-byte identical** to what you uploaded.

---

## Project Structure

```
project/
├── backend/          ← Express.js + MongoDB API
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Appointment.js
│   │   └── Announcement.js
│   ├── routes/index.js   ← all routes in one file
│   ├── server.js
│   ├── seed.js
│   └── .env.example
│
└── frontend/         ← Your original Vite + React project
    ├── src/
    │   ├── components/   ← UNCHANGED — your original files
    │   ├── lib/api.ts    ← NEW
    │   ├── hooks/useAuth.tsx  ← NEW
    │   ├── pages/LoginPage.tsx ← NEW
    │   ├── App.tsx       ← minimal changes only
    │   └── main.tsx      ← unchanged
    └── .env.example
```

---

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — set your MONGODB_URI
# For local MongoDB: mongodb://localhost:27017/student_advisory
# For Atlas:         mongodb+srv://user:pass@cluster.mongodb.net/student_advisory

npm run seed   # loads demo data
npm run dev    # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # already set to http://localhost:5000/api

npm run dev    # starts on http://localhost:3000
```

---

## Demo Login

| Role    | Email                           | Password     |
|---------|---------------------------------|--------------|
| Student | sarah.johnson@student.edu       | password123  |
| Advisor | r.anderson@university.edu       | password123  |
| Admin   | admin@university.edu            | password123  |

The seeded student **"Sarah Johnson"** matches the name hardcoded in your original UI components, so the experience is seamless.

---

## API Endpoints

| Method | Endpoint                        | Auth  | Description              |
|--------|---------------------------------|-------|--------------------------|
| POST   | /api/auth/register              | ✗     | Register new user        |
| POST   | /api/auth/login                 | ✗     | Login                    |
| GET    | /api/auth/me                    | ✓     | Current user             |
| PUT    | /api/auth/update-password       | ✓     | Change password          |
| GET    | /api/students/me                | student | Own profile            |
| PUT    | /api/students/me                | student | Update own profile     |
| GET    | /api/students                   | advisor | All students           |
| GET    | /api/students/:id               | ✓     | Student by ID            |
| PUT    | /api/students/:id               | advisor | Update student         |
| POST   | /api/students/:id/courses       | ✓     | Add course               |
| PUT    | /api/students/:id/courses/:cid  | ✓     | Update course            |
| DELETE | /api/students/:id/courses/:cid  | ✓     | Remove course            |
| GET    | /api/appointments               | ✓     | My appointments          |
| POST   | /api/appointments               | ✓     | Book appointment         |
| PUT    | /api/appointments/:id           | ✓     | Update appointment       |
| DELETE | /api/appointments/:id           | ✓     | Cancel appointment       |
| GET    | /api/advisors                   | ✓     | List advisors            |
| GET    | /api/announcements              | ✓     | Announcements            |
| POST   | /api/announcements              | advisor | Post announcement      |

---

## MongoDB Atlas (Cloud)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) → Create free cluster
2. Create a database user
3. Whitelist your IP (or use 0.0.0.0/0 for development)
4. Copy the connection string into `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_advisory
   ```

---

## Deploy: Backend on Render + Frontend on Vercel

### 1) Push this repo to GitHub

- Commit your current project and push to a GitHub repository.
- Render and Vercel will both connect to the same repo.

### 2) Deploy backend on Render

This repo includes `render.yaml` at project root for the backend service.

- In Render: **New +** -> **Blueprint** -> select your GitHub repo.
- Render will create one web service using:
  - Root Directory: `backend`
  - Build Command: `npm ci`
  - Start Command: `npm start`
  - Health Check Path: `/api/health`

Set these Render environment variables:

- `MONGODB_URI` = your MongoDB Atlas URI
- `JWT_SECRET` = a long random secret
- `JWT_EXPIRES_IN` = `7d` (or your choice)
- `GROQ_API_KEY` = your Groq/Grok-compatible key (optional for AI features)
- `GROQ_MODEL` = `llama-3.1-8b-instant`
- `GROQ_MODEL_CANDIDATES` = `llama-3.1-8b-instant,llama-3.3-70b-versatile`
- `CLIENT_URLS` = your Vercel frontend URL(s), comma-separated

Example:

```env
CLIENT_URLS=https://your-app.vercel.app,https://your-custom-domain.com
```

After deploy, copy your Render backend URL, for example:

```text
https://saas-backend.onrender.com
```

### 3) Deploy frontend on Vercel

This repo includes `frontend/vercel.json` configured for Vite output (`build`) and SPA rewrites.

- In Vercel: **Add New Project** -> import the same GitHub repo.
- Set **Root Directory** to `frontend`.
- Vercel build settings should be:
  - Install Command: `npm install`
  - Build Command: `npm run build`
  - Output Directory: `build`

Set Vercel environment variable:

- `VITE_API_URL` = your Render backend API base URL + `/api`

Example:

```env
VITE_API_URL=https://saas-backend.onrender.com/api
```

Redeploy frontend after saving env vars.

### 4) Final CORS check

If frontend calls fail with CORS:

- Ensure Render `CLIENT_URLS` includes the exact Vercel domain(s).
- Do not include trailing slashes in `CLIENT_URLS`.
- Redeploy backend after updating env vars.
