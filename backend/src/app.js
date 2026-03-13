const express = require('express')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/authRoutes.route')
const courseRoutes = require("./routes/courseRoutes.route")
const enrollRoutes = require("./routes/enrollRoutes.routes")
const cors = require('cors')

const app = express()

app.use(cors({
    origin: ["http://localhost:5173","https://skillnet-ayp4.vercel.app"],
    credentials: true,
}))

app.use(cookieParser())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/courses", courseRoutes)
app.use("/api/courses/enroll", enrollRoutes)

module.exports = app

/* 
    
POST /api/auth/register    → register user
POST /api/auth/login       → login user
POST /api/auth/logout       → logout user
POST /api/courses/create   → admin create course
GET /api/courses           → get all courses
GET /api/courses/:id       → get course by id 
PUT /api/courses/:id       → admin edit/update course
DELETE /api/courses/:id    → admin delete course
POST /api/enroll           → user enrolls in courses
GET /api/courses/enrolled  → user get all enrolled courses 

*/