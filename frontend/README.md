# SkillNet (Course Enrollment Platform)

A full-stack **course management and enrollment platform** built with **React + Vite (frontend)** and **Node.js + Express + MongoDB (backend)**.

This app is designed to showcase a clean role-based experience for **Admins** and **Students** with a modern UI, secure authentication (JWT + cookies), and efficient backend checks that make enrolling fast and reliable.

---

## 🎯 Key Features (Recruiter-Friendly Summary)

### ✅ Role-based access (Admin vs Student)
- **Admins** can create, update, delete, and manage courses.
- **Students** can browse courses, view course details, and enroll with one click.
- The backend has fast checks to ensure a student cannot enroll twice.

### ⚡ Efficient Enrollment Flow (Fast Backend Check)
When a student clicks **Enroll**, the frontend calls the backend which:
1. Quickly verifies the course exists.
2. Checks if the student is already enrolled.
3. Returns `enrolled: true|false` so the UI can show the correct button state (e.g. “Enrolled” vs “Enroll Now”).

This avoids duplicate enrollments and keeps the user experience snappy.

### 🔐 Secure Authentication
- JWT tokens stored in **HTTP-only cookies**.
- Logout adds the token to a **blacklist** so it can’t be reused.
- Protected routes verify the token on every request.

### 🧑‍💻 Clean Project Architecture
- **Frontend**: React components, context-based auth, API service layer.
- **Backend**: Express routes, controllers, MongoDB models, middleware for auth/role checks.

---

## 📌 What Admins Can Do

Admins (identified by `role: "admin"`) can:
- Create new courses (title, description, price, etc.)
- Update course details
- Delete courses
- View all available courses

These actions are protected by a middleware that checks the JWT role.

---

## 📌 What Students Can Do

Students (default role) can:
- Register / log in / log out
- Browse all courses
- View course details
- Enroll in a course (one click)
- See which courses they are already enrolled in (fast backend check)

When a student visits a course page, the frontend calls an endpoint that returns whether they are already enrolled. If not enrolled, the UI shows an **"Enroll Now"** button.

---

## 🚀 Run Locally (Dev Setup)

### 1) Prerequisites
- Node.js (16+ recommended)
- npm (comes with Node)
- MongoDB (local or Atlas)

### 2) Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```env
PORT=5000
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-secret>
```

Start backend:

```bash
npm run dev
```

### 3) Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

---

## 📁 Project Structure (High Level)

### Backend
- `server.js` - entry point, connects to MongoDB and mounts routes
- `src/controllers/` - request handlers (auth, courses, enrollment)
- `src/models/` - Mongoose schemas (User, Course, Enrollment, Blacklist)
- `src/middlewares/` - auth guard + admin guard
- `src/routes/` - organized endpoint routes

### Frontend
- `src/context/AuthContext.jsx` - auth state + helpers (login, logout, fetch profile)
- `src/components/` - UI components for courses, enrollment, navigation
- `src/pages/` - routes (Home, Login, Register, Admin Dashboard)
- `src/config/axios.js` - axios instance with cookie support

---

## ✅ How Enrollment Works (Backend Flow)

1. Frontend sends `POST /enroll` with `{ courseId }`.
2. Backend validates the `courseId` and ensures the course exists.
3. Backend searches the `enrollments` collection to see if the user already has an enrollment record.
4. If already enrolled, it returns `{ enrolled: true }` and a message.
5. If not, it creates a new enrollment and returns `{ enrolled: true, userEnroll: { ... } }`.

This is why the UI can instantly reflect enrollment status and prevent duplicates.

---

## 🛠️ Production Notes (Optional)

- Ensure `JWT_SECRET` is a strong random value.
- Use HTTPS and set secure cookie flags in production.
- Add rate limiting / validation to harden endpoints.
- Add tests for critical paths (auth, enrollment, admin operations).

---

If you need a walkthrough of any specific feature (e.g., the enrollment API or admin course CRUD), just ask!
